// LINT_TAG 99C446E56153FC02B24F05D5BEAFD5628AFF5AA39CC8EAA54D0A1FA4CAE709A

import { TmJobTypeQueryService } from './tmJobTypeQuery.sevice';
import {MESSAGE_DIALOG_BOX} from '../../../../../../components/common/enums-angular';
import { TmJobTypeCommonController } from '../tmJobTypeCommon.controller';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import DataService from '../../../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { TmJobTypeDomain } from '../tmJobType.domain';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import $log from 'hlog';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';

@Component({
	selector: 'tm-job-type-query',
	templateUrl: './tmJobTypeQuery.html'
  })
  export class TmJobTypeQuery extends TmJobTypeCommonController implements OnInit, OnDestroy {
    tmJobTypeQueryService: TmJobTypeQueryService;
    dataService: DataService;
    vari: any[];
    domain: TmJobTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    constructor(tmJobTypeQueryService: TmJobTypeQueryService, dataService: DataService, 
        tmJobTypeDomain: TmJobTypeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("tmJobTypeQuery",tmJobTypeQueryService, dataService,messageDialogBoxService, uiRouter, tmJobTypeDomain, rootScope);
        this.tmJobTypeQueryService = tmJobTypeQueryService;
        this.dataService = dataService;
        this.domain = tmJobTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            $log.info( 'recordChanged' );
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "jobCode": '',
            "jobCodeDesc":''
        }
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "jobCode":      this.domain.queryData.jobCode,
            "jobCodeDesc":  this.domain.queryData.jobCodeDesc,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.tmJobTypeQueryService.getTmJobTypeList( params )
            .subscribe( data => {
                $log.info( 'getMDCategoryList: ', data );
                if ( data.message ) {
                    showModal('#warningMess');
                } else {
                    this.domain.originalGridData = data.jobCodeList;
                    this.domain.currentGridResults = data.jobCodeList;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = new Date(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}
