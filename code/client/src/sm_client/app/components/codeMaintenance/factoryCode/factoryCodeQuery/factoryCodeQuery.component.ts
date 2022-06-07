// LINT_TAG 3320467AEA9B1BF9863A3D49D2EF3D036EB0FB7D41F44A7B553273638A6E0C05
'use strict';
import $log from 'hlog';
import { Inject, OnInit, OnDestroy, Component } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/core';
import { FactoryCodeQueryService } from './factoryCodeQuery.service';
import FactoryCodeDomain from '../factoryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { FactoryCodeCommonController } from '../factoryCodeCommon.controller';
import { FactoryCodeListRequestDTO } from '../../../../common/dataservice/dto/factoryCodeListRequestDTO.model';
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 

@Component({
    selector: 'factory-code-query',
    templateUrl: './factoryCodeQuery.html'
})

export class FactoryCodeQuery extends FactoryCodeCommonController implements OnInit, OnDestroy {
    // constructor(factoryCodeQueryService, dataService, $state, factorycodedomain, $stateParams, $q, $scope, $location, $timeout, factorycodeservice, messageDialogBoxService) {
    //     super(factoryCodeQueryService, dataService, $state, factorycodedomain, $stateParams, $q, $scope, messageDialogBoxService);
    //     this.scope = $scope;
    //     this.location = $location;
    //     this.$state = $state;
    //     this.fromState = $stateParams.fromState;
    //     this.factoryCodeQueryService = factoryCodeQueryService;
    //     this.parentScope = $scope.$parent.$parent.vm;
    //     this.factoryCodeService = factorycodeservice;
    //     this.domain = factorycodedomain;
    //     $scope.$on('RECORD_CHANGED', function () {
    //         $log.info('recordChanged');
    //     });
    // }
    factoryCodeQueryService: FactoryCodeQueryService;
    dataService: DataService;
    domain: FactoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    constructor(factoryCodeQueryService: FactoryCodeQueryService, dataService: DataService,
        factoryCodeDomain: FactoryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any){
        super('factoryCodeQuery', dataService, uiRouter, factoryCodeDomain, rootScope);
        
        this.factoryCodeQueryService = factoryCodeQueryService;
        this.dataService = dataService;
        this.domain = factoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {
            factoryCode: null,
            factoryDesc: null,
            appliesToAm: undefined,
            appliesToIp: undefined,
            appliesToRi: undefined,
            appliesToNc: undefined,
            appliesToCa: undefined,
            appliesToDm: undefined,
            usingChildren: false
        };
        this.domain.active = true;
    }

    checkBoxToggled(event: any): void { 
        triStateCheckBoxToggled(event);
    }

    queryData() {
        $log.info('queryData');
        let params: FactoryCodeListRequestDTO = {
            "factoryCode":  this.domain.queryData.factoryCode,
            "factoryDesc":  this.domain.queryData.factoryDesc,
            "RStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "appliesToAm":  this.convertCheckbox(this.domain.queryData.appliesToAm),
            "appliesToIp":  this.convertCheckbox(this.domain.queryData.appliesToIp),
            "appliesToRi":  this.convertCheckbox(this.domain.queryData.appliesToRi),
            "appliesToNc":  this.convertCheckbox(this.domain.queryData.appliesToNc),
            "appliesToCa":  this.convertCheckbox(this.domain.queryData.appliesToCa),
            "appliesToDm":  this.convertCheckbox(this.domain.queryData.appliesToDm),
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.factoryCodeQueryService.listFactoryCodes(params)
            .subscribe(data => {
                $log.info('listFactoryCodes: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gFactoryCodesList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.uiRouter.stateService.go('app.codemaintenance.factorycode.factorycodelist');
                }
            });
    }
}
