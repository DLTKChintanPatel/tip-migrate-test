// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RskVoidQueryService } from './rskVoidQuery.service';
import {RskVoidDomain} from '../rskVoid.domain';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import $log from 'hlog'
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
	selector: 'rsk-void-query',
	templateUrl: './rskVoidQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, CommonModule, TipQaUiComponent, PartNumberFindFormComponent, GenericCodeMaintenanceQueryComponent]
  })
export class RskVoidQuery extends BaseComponentController implements OnInit, OnDestroy {
    rskVoidQueryService: RskVoidQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RskVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
    query: any;
    criticalView: TipQaUiElement[];
    lookUpUIElementById: any;

    constructor(rskVoidQueryService: RskVoidQueryService, angularDataService: AngularDataService, rskVoidDomain: RskVoidDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("rskVoidQuery", angularDataService, navigationService, rskVoidDomain, tipSharedService);
        
        this.rskVoidQueryService = rskVoidQueryService;
        this.angularDataService = angularDataService;
        this.domain = rskVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.query = this.newQuery();
        this.query.rskStatus = this.query.statusList.map(item => item.id);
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
        let obj :any = {};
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
                "id":             "rskNumber",
                "elementType":    "input",
                "displayLabelID": "RSK_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "bindValue":      "rskNumber",
                "maxlength":      10,
                "helpdoc_key":    "RSK_Number"
            },
            {
                "id":                "rskStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "RSK_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.query,
                "dropdownselection": "statusList",
                "bindValue":         "rskStatus",
                "allOpenEvent":  this.allOpenRSKStatus.bind(this),
                "maxlength":         3,
                "clearEvent":    this.clearRSKStatus.bind(this)
            },
            {
                "id":             "rskPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      20,
                "bindValue":      "rskPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "rskLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      10,
                "bindValue":      "rskLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            },
            {
                "id":               "partNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "showLabel":        true,
                "dataSource":   this.query,
                "bindValue":        "partNumber",
                "ngClickEvent": this.insertPartNumber.bind(this),
                "maxlength":        50
            }
        ];
    }

    insertPartNumber() {
        this.partNumberFindFormComponent.showFindForm();
    }

    clickPartNumberOkFunction(selectedRow) {
        this.query.partNumber = selectedRow[0].partNumber;
    }

    runQuery() {
        let params = Object.assign({}, this.query, { "statusList": undefined });
        if (this.query.rskStatus.length <= 0) {
            let warningMessage = this.vari[0].MUST_SELECT_STATUS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        var self = this;
        this.rskVoidQueryService.runQuery(params).subscribe(data => {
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
                    self.domain.currentSelectedRecord = null;
                }
                self.navigateToPage("rskvoidlist", null, false);
            }
        });
    }

    navigateToPage(pageName, params, reloadPage) {
        let pagePath = 'app.rskvoid.' + pageName;
        if (reloadPage) {
            this.router.navigate([this.navigationService.getRouteForState(pagePath)], { queryParams: params, { "reload": pagePath } }).then(() => window.location.reload());
        } else {
            this.router.navigate([this.navigationService.getRouteForState(pagePath)], { queryParams: params });
        }
    }

    clearQuery() {
        this.query = this.newQuery();
        this.query.rskStatus = this.query.statusList.map(item => item.id);
        this.initializeUi();
    }

    allOpenRSKStatus(element) {
        this.query.rskStatus = this.query.statusList.map(item => item.id);
        let index = this.query.rskStatus.indexOf('CLS');
        this.query.rskStatus.splice(index, 1);
    }

    clearRSKStatus(element) {
        this.query.rskStatus = [];
    }

}
