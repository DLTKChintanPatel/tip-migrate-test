import { Component, Input, OnInit, Output, EventEmitter} from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { TipBooleanType } from 'src/sm_client/app/types/tipBasicTypes';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { QueryBuilderElement } from './query-builder.types';

@Component({
  selector: 'query-builder',
  templateUrl: './query-builder.html'
})

export class QueryBuilderComponent extends BaseComponentController implements OnInit {
    @Input() lang: Map<string, string>;
    @Input() qbContext: QueryBuilderElement;

    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    defaultQueryId: number = null;
    isDefault: TipBooleanType = 'F';
    
    constructor(dataService: DataService, uiRouter : UIRouter, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService) {
        super("queryBuilder", dataService, uiRouter, null, tipSharedService);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        // this.ogDefaults = {};
        // this.colsrc = {};
        // this.columns = [];
        // this.quickFields = [];
        // this.colsrc.columns = this.columns;
        // this.colsrc.quickFields = this.quickFields;
        // this.ops = new Map(); // group name, then array of operations for that group
        // this.opsrc = {};
        // this.valsrc = {};
        // this.relsrc = {};
        // this.queryView = [];
        // this.isQueryBuilderExpanded = false;
        // this.rowCounter = 0;
        // this.counter = 1;
        // this.showActive = false;
        // this.isQueryViewOnly = false;
        // this.internalUser = (this.userData.restrictSupplier == null && this.userData.restrictCustomer == null ? true : false);
        // this.queryType = null;
        // this.useDefault = true;
        // this.showList = true;
        // this.quickFindCol = null;
        // this.findFormLoad = {};
        // this.delim = "[" + this.dataService.getListDelimiters() + "]";
        // $log.info("delim: " + this.delim);
        // this.sreg = new RegExp(this.delim);
        // $log.info("sreg: " + this.sreg);

        // this.sortableOptionsQueryView = {
        //     "connectWith": '#QueryParentId .tipitem',
        //     'ui-floating': true,
        //     "stop":        (e, ui) => {
        //         var logEntry = this.queryView.map(function (i) {
        //             return i.id;
        //         }).join(', ');
        //     }
        // };

        // this.qbContext = {};
        // var self1 = this;
        // qbc = this;

        // this.vari = this.dataService.returnLanguage();
        // if (this.vari) {
        //     this.lang = this.vari[0];
        //     this.buildRelations(this);
        // } else {
        //     $scope.$on('LANGUAGE_READY', function () {
        //         self1.vari = self1.dataService.returnLanguage();
        //         self1.lang = self1.vari[0];
        //         self1.buildRelations(self1);
        //     });
        // }
        // $scope.$on('UPDATE_LANG', function() {
        //     self1.vari = self1.dataService.returnLanguage();
        //     self1.lang = self1.vari[0];
        //     self1.buildRelations(self1);
        // });

        // $scope.$on('PREP_QUERYBUILDER', function(event, arg) {
        //     $log.info("PREP_QUERYBUILDER event: ", event);
        //     self1.qbContext = arg;

        //     if ( self1.qbContext.queryType ) {
        //         self1.getSetup();
        //     }
        // });
        // $log.info("Ready to receive prep_querybuilder");
        // $log.info("Broadcast for SEND_QB_PREP");
        // $scope.$emit("SEND_QB_PREP", "ready");
        // if (this.qbContext.disableQuickFind) {
        //     angular.element( '#queryBuildTab' ).trigger( 'click' );
        // } else {
        //     angular.element( '#queryFindTab' ).trigger( 'click' );
        // }

        // this.allowedSecurityGroups = [];
        // this.selectedSecurityGroups = [];
        // this.isSingleSecGrp = false;
        // this.showSavePublicQueryOption = false;
        // this.dropdownSettings = {
        //     "scrollableHeight": '150px',
        //     "scrollable":       true,
        //     "showCheckAll":     false,
        //     "showUncheckAll":   false,
        //     "checkBoxes":       true
        // };
    }

    ngOnInit(): void {
    }
}
