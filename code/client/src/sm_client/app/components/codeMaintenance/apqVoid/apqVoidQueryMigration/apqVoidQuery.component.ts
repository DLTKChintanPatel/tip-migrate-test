// LINT_TAG 917621ED8B8AAAD89BDFDEE97BAE730929830F310053FEB36FA4B7E43A154C9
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
        super("tmJobTypeQuery",tmJobTypeQueryService, dataService,messageDialogBoxService, uiRouter, tmJobTypeDomain, rootScope) {
        this.tmJobTypeQueryService = tmJobTypeQueryService;
        this.dataService = dataService;
        this.domain = tmJobTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.query = this.newQuery();
        this.query.apqStatus = this.query.statusList.map(item => item.id);
        this.initialize();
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

    initialize() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignUILayoutDataSources(this.criticalView);
    }

    newQuery() {
        let obj = {};
        obj.statusList = this.buildStatusList();
        return obj;
    }

    buildStatusList() {
        let list = [
            { "id": "NEW", "name": this.getVariMessage('NEW') },
            { "id": "WA", "name": this.getVariMessage('WA') },
            { "id": "WP", "name": this.getVariMessage('WP') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];
        return list;
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id":             "apqNumber",
                "elementType":    "input",
                "displayLabelID": "APQ_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "apqNumber",
                "maxlength":      10,
                "helpdoc_key":    "APQ_Number"
            },
            {
                "id":                "apqStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "APQ_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "query",
                "dropdownselection": "statusList",
                "bindValue":         "apqStatus",
                "allOpenEventName":  "allOpenAPQStatus",
                "maxlength":         3,
                "clearEventName":    "clearAPQStatus"
            },
            {
                "id":             "apqPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      20,
                "bindValue":      "apqPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "apqLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "apqLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            }
        ];
    }

    runQuery() {
        let params = Object.assign({}, this.query, { "statusList": undefined });
        if (this.query.apqStatus.length <= 0) {
            let warningMessage = this.vari[0].MUST_SELECT_STATUS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        var self = this;
        this.apqVoidQueryService.runQuery(params).then(data => {
            $log.info("runQuery", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.originalGridData = data.list;
                if ( data.list.length > 0 ) {
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.currentRecordIndex];
                } else {
                    self.domain.currentRecordIndex = -1;
                    self.domain.currentSelectedRecord = null;
                }
                self.navigateToPage("apqvoidlist", null, false);
            }
        });
    }

    clearQuery() {
        this.query = this.newQuery();
        this.query.apqStatus = this.query.statusList.map(item => item.id);
        this.initialize();
    }

    allOpenAPQStatus(element) {
        this.query.apqStatus = this.query.statusList.map(item => item.id);
        let index = this.query.apqStatus.indexOf('CLS');
        this.query.apqStatus.splice(index, 1);
    }

    clearAPQStatus(element) {
        this.query.apqStatus = [];
    }
}

export default APQVoidQueryController;
