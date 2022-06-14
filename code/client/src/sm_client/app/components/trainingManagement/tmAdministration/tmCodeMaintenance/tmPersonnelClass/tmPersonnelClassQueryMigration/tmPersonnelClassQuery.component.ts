// LINT_TAG 605CF3051D172D1AA351E4C8D090330032BEEB6D4C363CA2AB8FF7F2A489A31F
'use strict';
import { TmJobTypeQueryService } from './tmJobTypeQuery.sevice';
import { TmJobTypeCommonController } from '../tmJobTypeCommon.controller';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import DataService from '../../../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { TmJobTypeDomain } from '../tmJobType.domain';
import $log from 'hlog';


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

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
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
        this.domain.queryData = [];
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "personnelClass":     this.domain.queryData.personnelClass,
            "personnelClassDesc": this.domain.queryData.personnelClassDesc,
            "rStatus":            this.domain.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit,
            "queryLbu":           this.domain.usingChildren
        };
        this.dataService.getTmPersonnelClassList( params )
            .then( data => {
                $log.info( 'getTmPersonnelClassList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.personnelClassList;
                    this.domain.currentGridResults = data.data.personnelClassList;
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

export default TmPersonnelClassQueryController;
