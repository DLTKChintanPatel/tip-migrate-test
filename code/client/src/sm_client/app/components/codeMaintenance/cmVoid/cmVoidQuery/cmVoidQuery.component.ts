// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CmVoidQueryService } from './cmVoidQuery.service';
import {CmVoidDomain} from '../cmVoid.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import * as lodash from 'lodash';
// TODO: Fix hlog import - import $log from "hlog";
import { ChangeManagementFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/changeManagementFindForm/changeManagementFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PoNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
	selector: 'cm-void-query',
	templateUrl: './cmVoidQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    CommonModule,
    TipQaUiComponent,
    GenericCodeMaintenanceQueryComponent,
    ChangeManagementFindFormComponent,
    PartNumberFindFormComponent,
    PoNumberFindFormComponent,
    LoginIdFindFormComponent
  ]
  })
export class CmVoidQuery extends BaseComponentController implements OnInit, OnDestroy {
    cmVoidQueryService: CmVoidQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CmVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ChangeManagementFindFormComponent) changeManagementFindFormComponent : ChangeManagementFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindFormComponent : PoNumberFindFormComponent;
    query: any;
    lookUpUIElementById: any;
    criticalView: TipQaUiElement[];

    constructor(cmVoidQueryService: CmVoidQueryService, angularDataService: AngularDataService, cmVoidDomain: CmVoidDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("cmVoidQuery", angularDataService, navigationService, cmVoidDomain, tipSharedService);
        
        this.cmVoidQueryService = cmVoidQueryService;
        this.angularDataService = angularDataService;
        this.domain = cmVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        if (this.objectIsEmpty(this.domain.query)) {
            this.clearQuery();
        } else {
            this.query = this.domain.query;
        }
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
                "id":               "cmNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "CM_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":   this.query,
                "bindValue":        "cmnumber",
                "maxlength":        12,
                "ngClickEvent": this.lookupChangeManagement.bind(this),
                "helpdoc_key":      "CM_Number"
            },
            {
                "id":                "cmStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "CM_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.query,
                "dropdownselection": "statusList",
                "bindValue":         "cmStatus",
                "allOpenEvent":  this.allOpenCmStatus.bind(this),
                "maxlength":         3,
                "clearEvent":    this.clearCmStatus.bind(this)
            },
            {
                "id":               "cmPn",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":   this.query,
                "maxlength":        50,
                "bindValue":        "cmPn",
                "ngClickEvent": this.lookupPartNumber.bind(this),
                "helpdoc_key":      "PART_NUMBER"
            },
            {
                "id":               "cmPo",
                "elementType":      "searchableinput",
                "displayLabelID":   "PO_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":   this.query,
                "maxlength":        20,
                "bindValue":        "cmPo",
                "ngClickEvent": this.lookupPoNumber.bind(this),
                "helpdoc_key":      "PO_NUMBER"
            }
    ];
    }

    runQuery() {
        if (this.query.cmStatus.length <= 0) {
            let warningMessage = this.vari[0].MUST_SELECT_STATUS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params = {
            ...this.query,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };
        this.domain.query = lodash.cloneDeep(this.query);

        this.cmVoidQueryService.runQuery(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("runQuery", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.cmList;
                if ( this.domain.originalGridData.length > 0 ) {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                } else {
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                }
                this.navigateToPage("cmvoidlist", null, false);
            }
        });
    }

    clearQuery() {
        this.query = {};
        this.query.statusList = this.buildStatusList();
        this.query.cmStatus = this.query.statusList.map(item => item.id);
        this.domain.query = lodash.cloneDeep(this.query);
        this.initializeUi();
    }

    allOpenCmStatus() {
        this.query.cmStatus = this.query.statusList.map(item => item.id);
        let index = this.query.cmStatus.indexOf('CLS');
        this.query.cmStatus.splice(index, 1);
    }

    clearCmStatus() {
        this.query.cmStatus = [];
    }

    lookupChangeManagement() {
        // TODO: Fix hlog usage - $log.info("lookupChangeManagement");
        this.changeManagementFindFormComponent.showFindForm();
    }

    changeManagementGridClickOK(row) {
        if (row && row.length > 0) {
            this.query.cmnumber = row[0].cmnumber;
        }
    }

    lookupPartNumber() {
        // TODO: Fix hlog usage - $log.info("lookupPartNumber");
        this.partNumberFindFormComponent.showFindForm();
    }

    clickPartNumberOkFunction(rows) {
        if (rows && rows[0]) {
            this.query.cmPn = rows[0].partNumber;
        }
    }

    lookupPoNumber() {
        this.poNumberFindFormComponent.showFindForm();
    }

    clickOK(selectedRow) {
        if (selectedRow && selectedRow[0]) {
            this.query.cmPo = selectedRow[0].poNumber;
        }
    }

    navigateToPage(pageName, params, reloadPage) {
        let pagePath = 'app.cmvoid.' + pageName;
        if (reloadPage) {
            this.router.navigate([this.navigationService.getRouteForState(pagePath)], { queryParams: params, { "reload": pagePath } }).then(() => window.location.reload());
        } else {
            this.router.navigate([this.navigationService.getRouteForState(pagePath)], { queryParams: params });
        }
    }

}
