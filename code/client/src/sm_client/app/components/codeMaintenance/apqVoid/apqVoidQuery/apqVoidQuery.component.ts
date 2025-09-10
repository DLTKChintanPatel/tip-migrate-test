'use strict';
import { ApqVoidQueryService } from './apqVoidQuery.service';
import { ApqVoidCommonController } from '../apqVoidCommon.controller';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { ApqVoidDomain } from '../apqVoid.domain';
import { uiLayoutUtils } from '../../../../../app/utils/uiLayoutUtils'
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { ChangeDetectorRef } from '@angular/core';

@Component({
	selector: 'apq-void-query',
	templateUrl: './apqVoidQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiComponent
    ],  })
  export class ApqVoidQuery extends ApqVoidCommonController implements OnInit, OnDestroy {
    apqVoidQueryService: ApqVoidQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ApqVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    query: any;
    criticalView: TipQaUiElement[];
    lookUpUIElementById: any;
    constructor(apqVoidQueryService: ApqVoidQueryService, angularDataService: AngularDataService, 
        apqVoidDomain: ApqVoidDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router, private cdr: ChangeDetectorRef) {
        super("apqVoidQuery", apqVoidQueryService, angularDataService, messageDialogBoxService, navigationService, apqVoidDomain, tipSharedService, router);
        this.apqVoidQueryService = apqVoidQueryService;
        this.angularDataService = angularDataService;
        this.domain = apqVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.returnLanguage();
        this.query = this.newQuery();
        this.query.apqStatus = this.query.statusList.map(item => item.id);
        this.setAccess();
    }

    ngOnInit(): void {
        super.onInit();
        this.initialize();
        // Initialize language variables - this ensures vari[0] is available for UI elements
        this.vari = this.angularDataService.returnLanguage();
        // Trigger change detection to update UI elements with language data
        this.cdr.detectChanges();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initialize() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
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
                "dataSource": this.query,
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
                "dataSource":   this.query,
                "dropdownselection": "statusList",
                "bindValue":         "apqStatus",
                "allOpenEvent":  this.allOpenAPQStatus.bind(this),
                "maxlength":         3,
                "clearEvent":    this.clearAPQStatus.bind(this)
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
                "dataSource": this.query,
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
                "dataSource": this.query,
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
            // TODO: Fix hlog usage - $log.info("runQuery", data);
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
                    self.domain.currentSelectedRecord = {};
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

    allOpenAPQStatus() {
        this.query.apqStatus = this.query.statusList.map(item => item.id);
        let index = this.query.apqStatus.indexOf('CLS');
        this.query.apqStatus.splice(index, 1);
    }

    clearAPQStatus() {
        this.query.apqStatus = [];
    }
}

