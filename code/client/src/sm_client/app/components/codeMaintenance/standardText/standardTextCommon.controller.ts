import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { StandardTextDomain } from "./standardText.domain";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";

export class StandardTextCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, standardTextDomain: StandardTextDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, standardTextDomain, tipSharedService, router);
    }

    convertDataForUI(item) {
        item.dateModifiedText = dateToFrmtDateDetailed(item.dateModified);
        item.appliesToAmCriteriaValue = item.appliesToAmCriteria == 'T' ? true : false;
        item.appliesToAmResultValue = item.appliesToAmResult == 'T' ? true : false;
        item.appliesToChProductValue = item.appliesToChProduct == 'T' ? true : false;
        item.appliesToChComplaintValue = item.appliesToChComplaint == 'T' ? true : false;
        item.appliesToChEvalValue = item.appliesToChEval == 'T' ? true : false;
        item.appliesToChCauseValue = item.appliesToChCause == 'T' ? true : false;
        item.appliesToChCloseValue = item.appliesToChClose == 'T' ? true : false;
        item.appliesToGtCriteriaValue = item.appliesToGtCriteria == 'T' ? true : false;
        item.appliesToGtResultValue = item.appliesToGtResult == 'T' ? true : false;
        item.appliesToSnTestInspValue = item.appliesToSnTestInsp == 'T' ? true : false;
        item.appliesToIpCriteriaValue = item.appliesToIpCriteria == 'T' ? true : false;
        item.appliesToIpResultValue = item.appliesToIpResult == 'T' ? true : false;
        item.appliesToIpFaiScopeValue = item.appliesToIpFaiScope == 'T' ? true : false;
        item.appliesToRiCriteriaValue = item.appliesToRiCriteria == 'T' ? true : false;
        item.appliesToRiResultValue = item.appliesToRiResult == 'T' ? true : false;
        item.appliesToCaDiscrepancyValue = item.appliesToCaDiscrepancy == 'T' ? true : false;
        item.appliesToCaCauseValue = item.appliesToCaCause == 'T' ? true : false;
        item.appliesToCaFollowupValue = item.appliesToCaFollowup == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.appliesToAmCriteria = item.appliesToAmCriteriaValue == true ? 'T' : 'F';
        item.appliesToAmResult = item.appliesToAmResultValue == true ? 'T' : 'F';
        item.appliesToChProduct = item.appliesToChProductValue == true ? 'T' : 'F';
        item.appliesToChComplaint = item.appliesToChComplaintValue == true ? 'T' : 'F';
        item.appliesToChEval = item.appliesToChEvalValue == true ? 'T' : 'F';
        item.appliesToChCause = item.appliesToChCauseValue == true ? 'T' : 'F';
        item.appliesToChClose = item.appliesToChCloseValue == true ? 'T' : 'F';
        item.appliesToGtCriteria = item.appliesToGtCriteriaValue == true ? 'T' : 'F';
        item.appliesToGtResult = item.appliesToGtResultValue == true ? 'T' : 'F';
        item.appliesToSnTestInsp = item.appliesToSnTestInspValue == true ? 'T' : 'F';
        item.appliesToIpCriteria = item.appliesToIpCriteriaValue == true ? 'T' : 'F';
        item.appliesToIpResult = item.appliesToIpResultValue == true ? 'T' : 'F';
        item.appliesToIpFaiScope = item.appliesToIpFaiScopeValue == true ? 'T' : 'F';
        item.appliesToRiCriteria = item.appliesToRiCriteriaValue == true ? 'T' : 'F';
        item.appliesToRiResult = item.appliesToRiResultValue == true ? 'T' : 'F';
        item.appliesToCaDiscrepancy = item.appliesToCaDiscrepancyValue == true ? 'T' : 'F';
        item.appliesToCaCause = item.appliesToCaCauseValue == true ? 'T' : 'F';
        item.appliesToCaFollowup = item.appliesToCaFollowupValue == true ? 'T' : 'F';
    }

    convertDataForQuery(item) {
        item.appliesToAmCriteria = item.appliesToAmCriteriaValue == null ? null : (item.appliesToAmCriteriaValue == true ? 'T' : 'F');
        item.appliesToAmResult = item.appliesToAmResultValue == null ? null : (item.appliesToAmResultValue == true ? 'T' : 'F');
        item.appliesToChProduct = item.appliesToChProductValue == null ? null : (item.appliesToChProductValue == true ? 'T' : 'F');
        item.appliesToChComplaint = item.appliesToChComplaintValue == null ? null : (item.appliesToChComplaintValue == true ? 'T' : 'F');
        item.appliesToChEval = item.appliesToChEvalValue == null ? null : (item.appliesToChEvalValue == true ? 'T' : 'F');
        item.appliesToChCause = item.appliesToChCauseValue == null ? null : (item.appliesToChCauseValue == true ? 'T' : 'F');
        item.appliesToChClose = item.appliesToChCloseValue == null ? null : (item.appliesToChCloseValue == true ? 'T' : 'F');
        item.appliesToGtCriteria = item.appliesToGtCriteriaValue == null ? null : (item.appliesToGtCriteriaValue == true ? 'T' : 'F');
        item.appliesToGtResult = item.appliesToGtResultValue == null ? null : (item.appliesToGtResultValue == true ? 'T' : 'F');
        item.appliesToSnTestInsp = item.appliesToSnTestInspValue == null ? null : (item.appliesToSnTestInspValue == true ? 'T' : 'F');
        item.appliesToIpCriteria = item.appliesToIpCriteriaValue == null ? null : (item.appliesToIpCriteriaValue == true ? 'T' : 'F');
        item.appliesToIpResult = item.appliesToIpResultValue == null ? null : (item.appliesToIpResultValue == true ? 'T' : 'F');
        item.appliesToIpFaiScope = item.appliesToIpFaiScopeValue == null ? null : (item.appliesToIpFaiScopeValue == true ? 'T' : 'F');
        item.appliesToRiCriteria = item.appliesToRiCriteriaValue == null ? null : (item.appliesToRiCriteriaValue == true ? 'T' : 'F');
        item.appliesToRiResult = item.appliesToRiResultValue == null ? null : (item.appliesToRiResultValue == true ? 'T' : 'F');
        item.appliesToCaDiscrepancy = item.appliesToCaDiscrepancyValue == null ? null : (item.appliesToCaDiscrepancyValue == true ? 'T' : 'F');
        item.appliesToCaCause = item.appliesToCaCauseValue == null ? null : (item.appliesToCaCauseValue == true ? 'T' : 'F');
        item.appliesToCaFollowup = item.appliesToCaFollowupValue == null ? null : (item.appliesToCaFollowupValue == true ? 'T' : 'F');
    }
}