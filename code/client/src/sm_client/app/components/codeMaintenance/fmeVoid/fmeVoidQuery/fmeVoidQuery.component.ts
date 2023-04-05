// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from '../../../../../app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import { FmeVoidQueryService } from './fmeVoidQuery.service';
import {FmeVoidDomain} from '../fmeVoid.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { uiLayoutUtils } from '../../../../../app/utils/uiLayoutUtils';
import { TipQaUiElement } from '../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import $log from 'hlog';
import Enums from '../../../common/enums';

@Component({
	selector: 'fme-void-query',
	templateUrl: './fmeVoidQuery.html'
  })
export class FmeVoidQuery extends BaseComponentController implements OnInit, OnDestroy {
    fmeVoidQueryService: FmeVoidQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FmeVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    query: any;
    lookUpUIElementById: any;
    criticalView: TipQaUiElement[];

    constructor(fmeVoidQueryService: FmeVoidQueryService, angularDataService: AngularDataService, 
        fmeVoidDomain: FmeVoidDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("fmeVoidQuery", angularDataService, uiRouter, fmeVoidDomain, tipSharedService);
        
        this.fmeVoidQueryService = fmeVoidQueryService;
        this.angularDataService = angularDataService;
        this.domain = fmeVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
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
            this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        
        this.fmeVoidQueryService.runQuery(params).subscribe(data => {
            $log.info("runQuery", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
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
            this.uiRouter.stateService.go(pagePath, params, { "reload": pagePath });
        } else {
            this.uiRouter.stateService.go(pagePath, params);
        }
    }

}
