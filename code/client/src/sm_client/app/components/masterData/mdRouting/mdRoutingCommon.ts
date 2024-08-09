import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { MdRoutingDomain } from "./mdRouting.domain";
import { map } from "rxjs/operators";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { dateToFrmtDateDetailedWithoutAmPm } from "src/sm_client/app/utils/dateUtils";
import lodash from "lodash";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";


export class MdRoutingCommonController extends BaseComponentController {
    historyRecord: any;
    focusId: string;
    oldRouteCode: any;
    opStepListGridData: any[];
    selectedStep: any;
    selectedStepIndex: number;
    constructor(public name: string,public domain: MdRoutingDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
        
    }


    saveRoutingRecord() {
        if (this.validateRoutingRecord()) {
            let params = {
                    "businessUnit":   this.userData.businessUnit,
                    "isNew":          this.domain.newRecord,
                    "routeCode":      this.domain.routeCode ?   this.domain.routeCode : this.domain.routingData.routeCode,
                    "operationSteps": this.opStepListGridData ? this.opStepListGridData : this.domain.routingData.operationSteps
            };
            this.oldRouteCode = lodash.cloneDeep(this.domain.routingData.routeCode); // for mass update
            this.angularDataService.saveUpdateRouting( params ).pipe(map(response => response.body ))
                .subscribe( data => {
                    if ( data.message ) {
                        if ( data.message == "DUPLICATE_ROUTING" ) {
                            this.warningMessage = this.vari[0].DUPLICATE_ROUTING;
                            this.focusId = "routeCode";
                            showModal("#generalRoutingRouteWarningModal");
                        } else if ( data.message == "ROUTING_HISTORY_EXISTS" ) {
                            this.warningMessage = this.vari[0].ROUTING_HISTORY_EXISTS;
                            this.historyRecord = data.routeCode;
                            this.focusId = "routeCode";
                            showModal("#duplicateRoutingRouteWarningModal");
                        } else {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal("#generalRoutingRouteWarningModal");
                        }
                    } else {
                        if ( this.domain.newRecord == true ) {
                            this.domain.routingList.push( data.routeCode );
                            this.domain.selectedRouting = data.routeCode;
                            this.domain.selectedRoutingIndex = ( this.domain.routingList.length - 1 );
                        } else {
                            this.domain.routingList[this.domain.selectedRoutingIndex] = data.routeCode;
                            this.domain.selectedRouting = data.routeCode;
                        }
                        this.domain.routingData = data;
                        this.domain.routeCode = data.routeCode;
                        this.domain.newRecord = false;
                        this.domain.recordEdited = false;
                        this.domain.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(this.domain.routeCode.dateModified);
                        if (this.opStepListGridData) {
                            for (let j = 0; j < this.opStepListGridData.length; j++) {
                                if (this.selectedStep.stepOrder == this.opStepListGridData[j].stepOrder) {
                                    this.selectedStepIndex = j;
                                }
                            }
                        }
                        this.domain.applyOrCancelShow = false;
                        this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        this.fillOpCodeDesc();
                        this.openMassUpdate();
                    }
            } );
            
        }
    }

    validateRoutingRecord() {
        if (isNullOrEmpty(this.domain.routeCode.routeCode)) {
            this.warningMessage = this.getVariMessage('BLANK_ROUTE_CODE');
            this.focusId = "routeCode";
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            });
            return false;
        }

        if (isNullOrEmpty(this.domain.routeCode.routeNumber)) {
            this.warningMessage = this.getVariMessage('BLANK_ROUTE_NUMBER');
            this.focusId = "routeNumber";
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            });
            return false;
        }

        if (isNullOrEmpty(this.domain.routeCode.hostOrganization)) {
            this.warningMessage = this.getVariMessage('ENTER_HOST_ORGANIZATION');
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        if (isNullOrEmpty(this.domain.routeCode.mrpRouteRev) && this.domain.fromHost) {
            this.warningMessage = this.getVariMessage('ENTER_MRP_REVISION');
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        if (this.checkIfRoutingHasOperationStep()) {
            this.warningMessage = this.getVariMessage('REQUIRED_AT_LEAST_ONE_OPERATION_STEPS');
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                this.navigateToOpStepsRelTab();
            })
            return false;
        }
        return true;
    }

    navigateToOpStepsRelTab() {
        this.uiRouter.stateService.go('app.masterdata.mdrouting.mdroutingopstep');
    }

    
    doFocus () {
        if ( this.focusId ) {
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    checkIfRoutingHasOperationStep () {
        return (isNullOrEmpty(this.domain.routingData.operationSteps) && this.domain.routingData.operationSteps.length > 0)
        || (isNullOrEmpty(this.opStepListGridData) && this.opStepListGridData.length > 0);
    }


    openMassUpdate() {

    }

    fillOpCodeDesc() {

    }


}