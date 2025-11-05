'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from '../../../../../app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FmeVoidQueryService } from './fmeVoidQuery.service';
import {FmeVoidDomain} from '../fmeVoid.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { uiLayoutUtils } from '../../../../../app/utils/uiLayoutUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipQaUiComponent } from '../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.component';

@Component({
	selector: 'fme-void-query',
	templateUrl: './fmeVoidQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        TipQaUiComponent
    ]
})
export class FmeVoidQuery extends BaseComponentController implements OnInit, OnDestroy {
    fmeVoidQueryService: FmeVoidQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FmeVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    query: any;
    lookUpUIElementById: any;
    criticalView: TipQaUiElement[];

    constructor(fmeVoidQueryService: FmeVoidQueryService, angularDataService: AngularDataService, fmeVoidDomain: FmeVoidDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("fmeVoidQuery", angularDataService, navigationService, fmeVoidDomain, tipSharedService, router);
        
        this.fmeVoidQueryService = fmeVoidQueryService;
        this.angularDataService = angularDataService;
        this.domain = fmeVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.query = this.newQuery();
        this.query.fmeStatus = this.query.statusList.map(item => item.id);
        this.initializeUi();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeUi() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
    }

    newQuery() {
        let obj : any = {};
        obj.statusList = this.buildStatusList();
        return obj;
    }

    buildStatusList() {
        let list = [
            { "id": "NEW", "name": this.getVariMessage('NEW') },
            { "id": "WP", "name": this.getVariMessage('WP') },
            { "id": "WA", "name": this.getVariMessage('WA') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];
        return list;
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id":             "fmeNumber",
                "elementType":    "input",
                "displayLabelID": "FME_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "bindValue":      "fmeNumber",
                "maxlength":      10,
                "helpdoc_key":    "FME_Number"
            },
            {
                "id":                "fmeStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "FME_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.query,
                "dropdownselection": "statusList",
                "bindValue":         "fmeStatus",
                "allOpenEvent":  this.allOpenFMEStatus.bind(this),
                "maxlength":         3,
                "clearEvent":    this.clearFMEStatus.bind(this)
            },
            {
                "id":             "fmePn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      50,
                "bindValue":      "fmePn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "fmePo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      20,
                "bindValue":      "fmePo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "fmeLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      10,
                "bindValue":      "fmeLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            }
        ];
    }

    runQuery() {
        let params = Object.assign({}, this.query, { "statusList": undefined });
        if (this.query.fmeStatus.length <= 0) {
            let warningMessage = this.vari[0].YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        
        this.fmeVoidQueryService.runQuery(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("runQuery", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.list;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.navigateToPage("fmevoidlist", null, false);
            }
        });
    }

    clearQuery() {
        this.query = this.newQuery();
        this.query.fmeStatus = this.query.statusList.map(item => item.id);
        this.initializeUi();
    }

    allOpenFMEStatus(element) {
        this.query.fmeStatus = this.query.statusList.map(item => item.id);
        let index = this.query.fmeStatus.indexOf('CLS');
       this.query.fmeStatus.splice(index, 1);
    }

    clearFMEStatus(element) {
        this.query.fmeStatus = [];
    }

    navigateToPage(pageName, params, reloadPage) {
        let pagePath = 'app.fmevoid.' + pageName;
        if (reloadPage) {
            this.router.navigate([this.convertStateToRoute(pagePath)], { queryParams: { ...params, "reload": pagePath } }).then(() => window.location.reload());
        } else {
            this.router.navigate([this.convertStateToRoute(pagePath)], { queryParams: params });
        }
    }

}
