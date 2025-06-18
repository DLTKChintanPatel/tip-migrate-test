import { UIRouter } from '@uirouter/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import { DataSegmentDomain } from './dataSegment.domain';
import { FindCustomElementsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findCustomElementsRequestDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';

export class DataSegmentCommonController extends BaseComponentController {
    uiRouter: UIRouter;
    domain: DataSegmentDomain;
    dataSegmentService: any;
    userData: any;
    warningMessage: string;

    constructor(
        name: string,
        tipSharedService: TipSharedService,
        domain: DataSegmentDomain
    ) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.uiRouter = tipSharedService.uiRouter;
        this.domain = domain;
    }

    navToQuery(){
        this.uiRouter.stateService.go("app.datasegment.datasegmentquery");
    }
    navToList(){
        this.uiRouter.stateService.go("app.datasegment.datasegmentlist");
    }
    navToDetail(){
        this.uiRouter.stateService.go("app.datasegment.datasegmentdetail");
    }

    performQuery(
        segmentName: string,
        segmentTypeId: any,
        appliesToOperation: any,
        appliesToAM: any,
        appliesToDM: any,
        appliesToGT: any,
        appliesToSN: any,
        appliesToCA: any,
        appliesToNC: any,
        appliesToRI: any,
        appliesToIP: any,
        appliesToCH: any,
        appliesToSR: any,
        appliesToAPQ: any,
        appliesToRSK: any,
        appliesToFME: any,
        appliesToCM: any,
        appliesToFleetManagement: any,
        dataCaptureLevel: string
    ) {
        let elementType = "";
        if (segmentTypeId) {
            elementType = segmentTypeId == "datetimewithstamp" ? 'datetime' : segmentTypeId;
        }

        let params: FindCustomElementsRequestDTO = {
            "label":                    segmentName,
            "elementType":              elementType,
            "businessUnit":             this.userData.businessUnit,
            "appliesToOperation":       appliesToOperation == true ? "T" : (appliesToOperation == false ? 'F' : appliesToOperation),
            "appliesToAM":              appliesToAM == true ? "T" : (appliesToAM == false ? 'F' : appliesToAM),
            "appliesToDM":              appliesToDM == true ? "T" : (appliesToDM == false ? 'F' : appliesToDM),
            "appliesToGT":              appliesToGT == true ? "T" : (appliesToGT == false ? 'F' : appliesToGT),
            "appliesToSN":              appliesToSN == true ? "T" : (appliesToSN == false ? 'F' : appliesToSN),
            "appliesToCA":              appliesToCA == true ? "T" : (appliesToCA == false ? 'F' : appliesToCA),
            "appliesToNC":              appliesToNC == true ? "T" : (appliesToNC == false ? 'F' : appliesToNC),
            "appliesToRI":              appliesToRI == true ? "T" : (appliesToRI == false ? 'F' : appliesToRI),
            "appliesToIP":              appliesToIP == true ? "T" : (appliesToIP == false ? 'F' : appliesToIP),
            "appliesToCH":              appliesToCH == true ? "T" : (appliesToCH == false ? 'F' : appliesToCH),
            "appliesToSR":              appliesToSR == true ? "T" : (appliesToSR == false ? 'F' : appliesToSR),
            "appliesToAPQ":             appliesToAPQ == true ? "T" : (appliesToAPQ == false ? 'F' : appliesToAPQ),
            "appliesToRSK":             appliesToRSK == true ? "T" : (appliesToRSK == false ? 'F' : appliesToRSK),
            "appliesToFME":             appliesToFME == true ? "T" : (appliesToFME == false ? 'F' : appliesToFME),
            "appliesToCM":              appliesToCM == true ? "T" : (appliesToCM == false ? 'F' : appliesToCM),
            "appliesToFleetManagement": appliesToFleetManagement == true ? "T" : (appliesToFleetManagement == false ? 'F' : appliesToFleetManagement),
            "dataCaptureLevel":         dataCaptureLevel,
            "isFromDataSegmentQuery":   true,
            "RStatus":                  this.domain.active == true ? "A" : "I",
            "queryLbu":                 this.domain.usingChildren
        };
        this.dataSegmentService.findCustomElement(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#warningModal");
            } else {
                if (data.customElements) {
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
}
