'use strict';

import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import angular from 'angular';
import $log from 'hlog';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmCommodityToCommoncritCommonController } from './amCommdityToCommonCritCommon.controller';
import { AmCommodityToCommonRealtionDomain } from './amCommodityToCommonRelation.domain';
import { AmCommodityToCommonRelationService } from './amCommodityToCommonRelation.service';

@Component({
    selector: 'am-commodity-to-common-relation',
    templateUrl: './amCommodityToCommonRelation.html'
})
export class CommodityToCommonRelation extends AmCommodityToCommoncritCommonController implements OnInit, OnDestroy {
    amCommodityToCommonRelationService: AmCommodityToCommonRelationService;
    domain: AmCommodityToCommonRealtionDomain;
    userData: any;

    constructor (
        tipSharedService: TipSharedService,
        domain: AmCommodityToCommonRealtionDomain,
        amCommodityToCommonRelationService: AmCommodityToCommonRelationService,
        @Inject('$rootScope') rootScope: any
    ) {
        super("amCommodityToCommonRelation", domain, tipSharedService);

        this.amCommodityToCommonRelationService = amCommodityToCommonRelationService;
        this.domain = domain;
        this.userData = this.amCommodityToCommonRelationService.getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) this.initLanguage();
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();

        this.deregisterLogOutListener = this.rootScope.$on('tip:logout', () => {
            $log.info( "traceableBOMQuery tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        });
    }

    setRecord(record: GCommCode) {
        this.domain.setCurrentCommodityCodeData(record);
        this.rootScope.$broadcast('COMMODITY_CHANGED');
    }

    // Navigation
    prevRecord () {
        if ( this.domain.commodityListForUI && this.domain.commodityListForUI.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.commodityListForUI[this.domain.currentRecordIndex] );
        }
    }

    nextRecord () {
        if ( this.domain.commodityListForUI && this.domain.commodityListForUI.length > 1 && this.domain.currentRecordIndex < this.domain.commodityListForUI.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.commodityListForUI[this.domain.currentRecordIndex] );
        }
    }

    firstRecord () {
        if ( this.domain.commodityListForUI && this.domain.commodityListForUI.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.commodityListForUI[this.domain.currentRecordIndex] );
        }
    }

    lastRecord () {
        if ( this.domain.commodityListForUI && this.domain.commodityListForUI.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.commodityListForUI.length - 1;
            this.setRecord( this.domain.commodityListForUI[this.domain.currentRecordIndex] );
        }
    }

    allowPrev() {
        return this.domain.commodityListForUI && this.domain.commodityListForUI.length && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.commodityListForUI && this.domain.commodityListForUI.length && this.domain.currentRecordIndex < (this.domain.commodityListForUI.length - 1);
    }
}
