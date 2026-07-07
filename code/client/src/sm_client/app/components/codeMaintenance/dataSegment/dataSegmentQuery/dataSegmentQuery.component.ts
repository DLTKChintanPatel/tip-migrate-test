// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnDestroy, OnInit } from "@angular/core";
import lodash from "lodash";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DataSegmentDomain } from "../dataSegment.domain";
import { DataSegmentService } from "../dataSegment.service";
import { DataSegmentCommonController } from "../dataSegmentCommon.controller";
import { DataSegmentQueryService } from "./dataSegmentQuery.service";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";
import { FeatureFlagService } from "src/sm_client/app/common/featureFlag/featureFlag.service";
import { FeatureFlagKeys } from "src/sm_client/app/common/featureFlag/feature-flag-keys";

@Component({
    selector: 'data-segment-query',
    templateUrl: './dataSegmentQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule
    ]
})
export class DataSegmentQuery extends DataSegmentCommonController implements OnInit, OnDestroy {
    appliesToAM     : any;
    appliesToAPQ    : any;
    appliesToCA     : any;
    appliesToCH     : any;
    appliesToCM     : any;
    appliesToDM     : any;
    appliesToFleetManagement: any;
    appliesToFME    : any;
    appliesToGT     : any;
    appliesToIP     : any;
    appliesToNC     : any;
    appliesToOperation: any;
    appliesToRI     : any;
    appliesToRSK    : any;
    appliesToSN     : any;
    appliesToSR     : any;
    dataCaptureLevel        : string;
    dataSegmentQueryService : DataSegmentQueryService;
    dataSegmentService      : DataSegmentService;
    defaultSegmentLabel     : string;
    domain                  : DataSegmentDomain;
    pieceSegmentTypeList    : { id: string; name: string; }[];
    screenIsViewOnly        : boolean;
    segmentName             : string;
    segmentRecord           : any;
    segmentTypeId           : any;
    segmentTypeList         : { id: string; name: string; }[];
    userData                : any;
    warningMessage          : string;

    constructor(datasegmentdomain: DataSegmentDomain, dataSegmentQueryService: DataSegmentQueryService, datasegmentservice: DataSegmentService, tipSharedService: TipSharedService, protected router: Router, private featureFlagService: FeatureFlagService) {
        super('dataSegmentQuery', tipSharedService, datasegmentdomain, router);
        super.activate();

        this.dataSegmentQueryService = dataSegmentQueryService;
        this.dataSegmentService = datasegmentservice;
        this.domain = datasegmentdomain;

        let params = tipSharedService.navigationService.getCurrentParams();
        if (params && params['accessType']) {
            this.domain.viewOnly = params['accessType'] != "E";
        }
    }
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=>{
            this.pieceSegmentTypeList = this.dataSegmentService.getPieceSegmentTypeList(this.lang());
            this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.lang());
        });
        this.subscribeToEventQueueService(this.domain, 'CREATE_SEGMENT', ()=>{
            this.navigate(['/app/datasegment/datasegmentdetail'], { 'initNew': true });
        });

        // this.domain.clear();
        this.warningMessage = "";
        this.domain.disableNavigation = true;
        this.domain.disableReactivate = true;
        this.initializeVariables();
        this.setUserAccess();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    clear() { //* query clear button calls this function
        this.initializeVariables();
    }

    setUserAccess() {
        this.screenIsViewOnly = false;
        if (this.segmentRecord && !lodash.isEqual(this.segmentRecord, {})) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
        } else {
            this.screenIsViewOnly = true;
        }
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
    }
    initializeVariables() {
        this.pieceSegmentTypeList = this.dataSegmentService.getPieceSegmentTypeList(this.lang());
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.lang());
        this.segmentName = "";
        this.defaultSegmentLabel = "";
        this.segmentTypeId = null;
        this.appliesToOperation = undefined;
        this.appliesToAM = undefined;
        this.appliesToDM = undefined;
        this.appliesToGT = undefined;
        this.appliesToSN = undefined;
        this.appliesToCA = undefined;
        this.appliesToNC = undefined;
        this.appliesToCH = undefined;
        this.appliesToRI = undefined;
        this.appliesToIP = undefined;
        this.appliesToSR = undefined;
        this.appliesToAPQ = undefined;
        this.appliesToRSK = undefined;
        this.appliesToFME = undefined;
        this.appliesToCM = undefined;
        this.appliesToFleetManagement = undefined;
        this.dataCaptureLevel = "";
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = false;
        this.domain.saveDataDisable = true;
        this.domain.originalGridData = this.domain.dataSegmentGridData;
        this.domain.clearQueryData();
    }

    trackById(obj: any){
        return obj.id;
    }

    filterSegmentTypeList() {
        // Bug 2618913 (flag: DATA_SEGMENT_QUERY_ALL_SEGMENT_TYPES): the Query tab is a SEARCH
        // surface - the "Applies To" checkboxes are independent search filters, not properties of
        // a record being created. The legacy logic hid customDataCalculation / spcDataEntry /
        // timeLapseEvent / timeControlled / recordAsset whenever "Applies To Operation" wasn't
        // checked, so those segments could not be queried by type (while the Find Data Segment
        // dialog, which has no such gate, showed them). When the flag is ON, show all types for
        // the selected data capture level, matching the Find Data Segment dialog.
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.DATA_SEGMENT_QUERY_ALL_SEGMENT_TYPES)) {
            let sortedSegmentTypeList = (this.dataCaptureLevel == 'P')
                ? this.pieceSegmentTypeList.slice()
                : this.segmentTypeList.slice();
            return sortedSegmentTypeList.sort((a, b) => (a.name > b.name) ? 1 : -1);
        }

        // Legacy behavior (flag OFF)
        let sortedSegmentTypeList = [];
        if (this.dataCaptureLevel == 'P') {
            sortedSegmentTypeList = this.pieceSegmentTypeList.slice();
        } else {
            if ((this.appliesToOperation == 'T' || this.appliesToOperation == true) &&
                    (this.appliesToAM != 'T' || this.appliesToAM == false) &&
                    (this.appliesToDM != 'T' || this.appliesToDM == false) &&
                    (this.appliesToGT != 'T' || this.appliesToGT == false) &&
                    (this.appliesToSN != 'T' || this.appliesToSN == false) &&
                    (this.appliesToCA != 'T' || this.appliesToCA == false) &&
                    (this.appliesToNC != 'T' || this.appliesToNC == false) &&
                    (this.appliesToRI != 'T' || this.appliesToRI == false) &&
                    (this.appliesToIP != 'T' || this.appliesToIP == false) &&
                    (this.appliesToCH != 'T' || this.appliesToCH == false) &&
                    (this.appliesToSR != 'T' || this.appliesToSR == false) &&
                    (this.appliesToAPQ != 'T' || this.appliesToAPQ == false) &&
                    (this.appliesToRSK != 'T' || this.appliesToRSK == false) &&
                    (this.appliesToFME != 'T' || this.appliesToFME == false) &&
                    (this.appliesToCM != 'T' || this.appliesToCM == false) &&
                    (this.appliesToFleetManagement != 'T' || this.appliesToFleetManagement == false)) {
                sortedSegmentTypeList = this.segmentTypeList.filter(segmentType => segmentType.id !== 'receiverInterface');
            } else {
                sortedSegmentTypeList = this.segmentTypeList.filter(segmentType => segmentType.id != 'spcDataEntry' && segmentType.id != 'customDataCalculation'
                    && segmentType.id != 'timeLapseEvent' && segmentType.id != 'timeControlled' && segmentType.id != "recordAsset");
            }
            if (!this.appliesToNC && !this.appliesToRI) {
                sortedSegmentTypeList = sortedSegmentTypeList.filter(segmentType => segmentType.id !== 'receiverInterface');
            }
        }
        return sortedSegmentTypeList.sort((a, b) => (a.name > b.name) ? 1 : -1);
    }

    performQuery() {
        const params = [
            this.segmentName,
            this.defaultSegmentLabel,
            this.segmentTypeId,
            this.appliesToOperation,
            this.appliesToAM,
            this.appliesToDM,
            this.appliesToGT,
            this.appliesToSN,
            this.appliesToCA,
            this.appliesToNC,
            this.appliesToRI,
            this.appliesToIP,
            this.appliesToCH,
            this.appliesToSR,
            this.appliesToAPQ,
            this.appliesToRSK,
            this.appliesToFME,
            this.appliesToCM,
            this.appliesToFleetManagement,
            this.dataCaptureLevel,
            true
        ];
		this.domain.initGridStateInfo();
        this.domain.queryParams = params;
        this.domain.gridStateInfo.listQueryInitiated = true;
        this.navToList();
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
