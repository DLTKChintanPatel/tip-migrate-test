// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { SampleMethodListService } from './sampleMethodList.service';
import {SampleMethodDomain, SampleMethodDomainEventTypes} from '../sampleMethod.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { SampleMethodListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodListRequestDTO.model';
import { GSamplePlansDTO } from 'src/sm_client/app/common/dataservice/dto/gSamplePlansDTO.model';


@Component({
	selector: 'sample-method-list',
	templateUrl: './sampleMethodList.html'
  })
export class SampleMethodList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    sampleMethodListService: SampleMethodListService;
    domain: SampleMethodDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GSamplePlansDTO> = {};
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(sampleMethodListService: SampleMethodListService, dataService: DataService,
        sampleMethodDomain: SampleMethodDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("sampleMethodList", dataService, uiRouter, sampleMethodDomain, tipSharedService);

        this.sampleMethodListService = sampleMethodListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_METHOD_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_METHOD_GRID_GENERIC_NAME;

        this.domain = sampleMethodDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        let promise : Promise<string> = (!this.domain.loadData) ? Promise.resolve('') : this.loadData();
        promise.then(() => {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GSamplePlansDTO, SampleMethodDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.sampleMethodListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        return new Promise<string> ((resolve) => {
            let params : SampleMethodListRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.sampleMethodListService.getSampleMethodListForCodeMaintenance(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.sampleMethodList.map((row: any) => {
                        row.samplForRiTrace = row.samplForRiTrace == 'T' ? true : false;
                        row.samplForIpTrace = row.samplForIpTrace == 'T' ? true : false;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.loadData = false;
                    resolve('');
                }
            });
        });
    }
}
