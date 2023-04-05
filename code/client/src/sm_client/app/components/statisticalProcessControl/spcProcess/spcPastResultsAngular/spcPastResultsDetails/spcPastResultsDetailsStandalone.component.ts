// LINT_TAG E4A689A2C685E9FF21F61B5B4B4E08445CBAEB784A43760A0C69BE1D1590BB3F
'use strict';
import { Component } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import $log from 'hlog';
import lodash from 'lodash';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { showModal } from '../../../../../utils/htmlComponentUtils';
import { SpcPastResultsDomain } from '../spcPastResults.domain';
import { SpcPastResultsDetailsComponent } from './spcPastResultsDetails.component';
import { SpcPastResultsDetailsService } from './spcPastResultsDetails.service';

@Component({
    selector: 'tip-spc-past-results-details',
    templateUrl: './spcPastResultsDetails.standalone.html',
})
export class SpcPastResultsDetailsStandaloneComponent extends SpcPastResultsDetailsComponent {
    showWorkCenter: boolean;
    constructor(spcPastResultsDetailsService : SpcPastResultsDetailsService, angularDataService: AngularDataService, spcPastResultsDomain: SpcPastResultsDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, angularDataService: AngularDataService){
        spcPastResultsDomain.standalone = true;
        super(spcPastResultsDetailsService, angularDataService, spcPastResultsDomain, uiRouter,  tipSharedService, angularDataService);

    }

    loadData(params) {
        $log.info('loadData');
        return new Promise((resolve) => {
            this.spcPastResultsDetailsService.listSpcSubgroups(params).subscribe(data => {
                $log.info('spcPastResultList: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                } else {
                    this.spcPastResultsDetailsService.listSpcPoints(params).subscribe(pointsData => {
                        if (pointsData.message) {
                            let warningMessage = this.vari[0][pointsData.message] ? this.vari[0][pointsData.message] : pointsData.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            resolve(false);
                        } else {
                            this.domain.gridData = data.spcSubgroupList;
                            this.domain.originalData = lodash.cloneDeep(data.spcSubgroupList);
                            this.domain.currentRecordIndex = this.domain.gridData.length > 0 ? this.domain.gridData.length - 1 : 0;
                            this.domain.currentSelectedRecord = this.domain.gridData[this.domain.currentRecordIndex];
                            this.domain.points = pointsData.spcPointList;
                            this.domain.createMapSource();
                            resolve(true);
                        }
                    });
                }
            });
        });
    }

    allowPrevRecord() {
        return this.domain.gridData && this.domain.gridData.length > 1 && this.domain.currentRecordIndex > 0;
    }

    prevRecord() {
        if (this.allowPrevRecord()) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridData[this.domain.currentRecordIndex]);
        }
    }

    allowNextRecord() {
        return this.domain.gridData && this.domain.gridData.length > 1 && this.domain.currentRecordIndex < this.domain.gridData.length - 1;
    }

    nextRecord() {
        if (this.allowNextRecord()) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gridData[this.domain.currentRecordIndex]);
        }
    }

    allowFirstRecord() {
        return this.domain.gridData && this.domain.gridData.length > 1 && this.domain.currentRecordIndex > 0;
    }

    firstRecord() {
        if (this.allowFirstRecord()) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gridData[this.domain.currentRecordIndex]);
        }
    }

    allowLastRecord() {
        return this.domain.gridData && this.domain.gridData.length > 1 && this.domain.currentRecordIndex < this.domain.gridData.length - 1;
    }

    lastRecord() {
        if (this.allowLastRecord()) {
            this.domain.currentRecordIndex = this.domain.gridData.length - 1;
            this.setRecord(this.domain.gridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        if (Object.keys(this.domain.currentSelectedRecord).length === 0 && this.domain.currentSelectedRecord.constructor === Object) {
            this.domain.sessionAvailable = false;
        } else {
            this.domain.sessionAvailable = true;
        }
        this.domain.dispatchEvent('SPC_PAST_RESULTS_RECORD_CHANGED');
    }

    openStandaloneSpcPastResultsDetails(params: StandaloneSpcPastResultDetailParams) {
        this.showWorkCenter = params.machine == 'FROMRI' ? false : true;
        this.getSetup().then(success => {
            if (success) {
                this.loadData(params).then((success1) => {
                    if (success1) {
                        showModal('#standalonewSpcPartResultsDetails');
                        this.clearValues();
                        this.loadChartData();
                        this.setupCharts();
                    }
                });
            }
        });
    }
}

export type StandaloneSpcPastResultDetailParams = {
    "partNumber":    string,
    "machine":       string,
    "businessUnit":  string,
    "workCenter"?:    string,
    "operationCode"?: string,
    "critSn"?:        number[],
}
