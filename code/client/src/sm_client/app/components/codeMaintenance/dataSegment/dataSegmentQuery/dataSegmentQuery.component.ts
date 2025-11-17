'use strict';

import { Component, OnDestroy, OnInit } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { FindCustomElementsRequestDTO } from "src/sm_client/app/common/dataservice/dto/findCustomElementsRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { DataSegmentDomain } from "../dataSegment.domain";
import { DataSegmentService } from "../dataSegment.service";
import { DataSegmentCommonController } from "../dataSegmentCommon.controller";
import { DataSegmentQueryService } from "./dataSegmentQuery.service";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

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
    domain                  : DataSegmentDomain;
    pieceSegmentTypeList    : { id: string; name: string; }[];
    screenIsViewOnly        : boolean;
    segmentName             : string;
    segmentRecord           : any;
    segmentTypeId           : any;
    segmentTypeList         : { id: string; name: string; }[];
    userData                : any;
    vari                    : any;
    warningMessage          : string;

    constructor(datasegmentdomain: DataSegmentDomain, dataSegmentQueryService: DataSegmentQueryService, datasegmentservice: DataSegmentService, tipSharedService: TipSharedService, protected router: Router) {
        super('dataSegmentQuery', tipSharedService, datasegmentdomain, router);
        super.activate();

        this.dataSegmentQueryService = dataSegmentQueryService;
        this.dataSegmentService = datasegmentservice;
        this.domain = datasegmentdomain;

        // if ($stateParams && $stateParams.accessType && $stateParams.accessType) {
        //     this.domain.viewOnly = $stateParams.accessType != "E";
        // }
        let params = tipSharedService.navigationService.getCurrentParams();
        if (params && params['accessType']) {
            this.domain.viewOnly = params['accessType'] != "E";
        }
    }
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=>{
            this.vari = this.dataSegmentQueryService.angularDataService.returnLanguage();
            this.pieceSegmentTypeList = this.dataSegmentService.getPieceSegmentTypeList(this.vari[0]);
            this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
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
        this.pieceSegmentTypeList = this.dataSegmentService.getPieceSegmentTypeList(this.vari[0]);
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.segmentName = "";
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
        let elementType = "";
        if (this.segmentTypeId) {
            //* reset elementType from datetimewithstamp to datetime
            elementType = this.segmentTypeId == "datetimewithstamp" ? 'datetime' : this.segmentTypeId;
        }

        let params: FindCustomElementsRequestDTO = {
            "label":                    this.segmentName,
            "elementType":              elementType,
            "businessUnit":             this.userData.businessUnit,
            "appliesToOperation":       this.appliesToOperation == true ? "T" : (this.appliesToOperation == false ? 'F' : this.appliesToOperation),
            "appliesToAM":              this.appliesToAM == true ? "T" : (this.appliesToAM == false ? 'F' : this.appliesToAM),
            "appliesToDM":              this.appliesToDM == true ? "T" : (this.appliesToDM == false ? 'F' : this.appliesToDM),
            "appliesToGT":              this.appliesToGT == true ? "T" : (this.appliesToGT == false ? 'F' : this.appliesToGT),
            "appliesToSN":              this.appliesToSN == true ? "T" : (this.appliesToSN == false ? 'F' : this.appliesToSN),
            "appliesToCA":              this.appliesToCA == true ? "T" : (this.appliesToCA == false ? 'F' : this.appliesToCA),
            "appliesToNC":              this.appliesToNC == true ? "T" : (this.appliesToNC == false ? 'F' : this.appliesToNC),
            "appliesToRI":              this.appliesToRI == true ? "T" : (this.appliesToRI == false ? 'F' : this.appliesToRI),
            "appliesToIP":              this.appliesToIP == true ? "T" : (this.appliesToIP == false ? 'F' : this.appliesToIP),
            "appliesToCH":              this.appliesToCH == true ? "T" : (this.appliesToCH == false ? 'F' : this.appliesToCH),
            "appliesToSR":              this.appliesToSR == true ? "T" : (this.appliesToSR == false ? 'F' : this.appliesToSR),
            "appliesToAPQ":             this.appliesToAPQ == true ? "T" : (this.appliesToAPQ == false ? 'F' : this.appliesToAPQ),
            "appliesToRSK":             this.appliesToRSK == true ? "T" : (this.appliesToRSK == false ? 'F' : this.appliesToRSK),
            "appliesToFME":             this.appliesToFME == true ? "T" : (this.appliesToFME == false ? 'F' : this.appliesToFME),
            "appliesToCM":              this.appliesToCM == true ? "T" : (this.appliesToCM == false ? 'F' : this.appliesToCM),
            "appliesToFleetManagement": this.appliesToFleetManagement == true ? "T" : (this.appliesToFleetManagement == false ? 'F' : this.appliesToFleetManagement),
            "dataCaptureLevel":         this.dataCaptureLevel,
            "isFromDataSegmentQuery":   true,
            "RStatus":                  this.domain.active == true ? "A" : "I",
            "queryLbu":                 this.domain.usingChildren
        };
        this.dataSegmentQueryService.findCustomElement(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#warningModal");
            } else {
                if (data.customElements) {
                    //* changing elementType from datetime to datetimewithstamp
                    //* to enable stamp functionality in tipqaui
                    this.dataSegmentService.updateElementType(data.customElements);
                    this.domain.dataSegmentGridData = data.customElements;
                } else {
                    this.domain.dataSegmentGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedDataSegment = {};
                this.domain.elementType = null;
                this.domain.label = null;

                this.navToList();
            }
        });
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
