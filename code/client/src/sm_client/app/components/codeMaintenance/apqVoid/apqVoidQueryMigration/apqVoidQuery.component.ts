// LINT_TAG 917621ED8B8AAAD89BDFDEE97BAE730929830F310053FEB36FA4B7E43A154C9
'use strict';
import { ApqVoidQueryService } from './apqVoidQuery.service';
import { ApqVoidCommonController } from '../apqVoidCommon.controller';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter} from '@uirouter/angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { ApqVoidDomain } from '../apqVoid.domain';
import $log from 'hlog';


@Component({
	selector: 'apq-void-query',
	templateUrl: './apqVoidQuery.html'
  })
  export class ApqVoidQuery extends ApqVoidCommonController implements OnInit, OnDestroy {
    apqVoidQueryService: ApqVoidQueryService;
    dataService: DataService;
    vari: any[];
    domain: ApqVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    query: any;
    criticalView: ({ id: string; elementType: string; displayLabelID: string; showLabel: boolean; isVisible: boolean; isReadOnly: boolean; isRequired: boolean; drawRedBorder: boolean; dataSourceName: string; bindValue: string; maxlength: number; helpdoc_key: string; dropdownselection?: undefined; allOpenEventName?: undefined; clearEventName?: undefined; } | { id: string; elementType: string; displayLabelID: string; showLabel: boolean; isVisible: boolean; isReadOnly: boolean; isRequired: boolean; drawRedBorder: boolean; dataSourceName: string; dropdownselection: string; bindValue: string; allOpenEventName: string; maxlength: number; clearEventName: string; helpdoc_key?: undefined; })[];
    constructor(apqVoidQueryService: ApqVoidQueryService, dataService: DataService, 
        apqVoidDomain: ApqVoidDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("apqVoidQuery",apqVoidQueryService, dataService,messageDialogBoxService, uiRouter, apqVoidDomain, rootScope);
        this.apqVoidQueryService = apqVoidQueryService;
        this.dataService = dataService;
        this.domain = apqVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.query = this.newQuery();
        this.query.apqStatus = this.query.statusList.map(item => item.id);
        this.initialize();
        this.setAccess();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initialize() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView ];
       // this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
       // this.assignUILayoutDataSources(this.criticalView);
    }

    newQuery() {
        let obj = {
            "statusList": [],
        };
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
        this.apqVoidQueryService.runQuery(params).subscribe(data => {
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


