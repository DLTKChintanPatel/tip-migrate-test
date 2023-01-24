import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { ValueChangedEvent } from "devextreme/ui/filter_builder";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import DataService from "../../common/dataservice/dataService";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import ChTypeDomain from "./chAdministration/chModuleSetup/chType/chType.domain";
import { ComplaintHandlingDomain } from "./complaintHandling.domain";
import { ComplaintHandlingService } from "./complaintHandling.service";

@Component({
    selector: 'complainthandling',
    templateUrl: './complaintHandling.htlml'
})
export class ComplaintHandlingComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {

    dataService: DataService;
    angularDataService: AngularDataService;

    constructor(public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, 
        public chTypeDomain: ChTypeDomain, public complainthandlingservice: ComplaintHandlingService) {

        super("complainthandling", domain, tipSharedService, notificationService, complaintHandlingServie);
        this.angularDataService = tipSharedService.angularDataService;
        this.dataService = tipSharedService.dataService;
        this.name = name;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.getPwadmin();
        this.getCaPwadmin();
        this.getNcPwadmin();
        this.messageDialogBoxService = messageDialogBoxService;
        this.notificationService = notificationService;
        this.chTypeListGridContainer = this.enums.CH_TYPE_LIST_GRID_CONTAINER;
        this.chTypeListGenericName = this.enums.CH_TYPE_LIST_GRID_GENERIC_NAME;
        this.chTypeListGridData = [];
        this.chSubscriptionGridContainer = 'chSubscriptionGridContainer';
        this.chSubscriptionGridData = [];
        this.chSubscriptionGridConfig = null;
        this.chSubscriptionModified = false;
        this.chSubscriptionModifiedRow = null;
        this.chSubscriptionSavedRow = null;
        this.keyDataGridContainer = 'keyDataGridContainer';
        this.keyDataGridConfig = null;
        this.keyDataGridData = [];
        this.keyDataCurrentData = [];
        this.keyDataOriginalData = [];
        this.keyDataModified = false;
        this.keyDataModifiedRow = null;
        this.keyDataSavedRow = null;
        this.yesAction = () => {
            angular.element('#warnignMessYesNoCh').modal('hide');
        };
        this.noAction = () => {
            angular.element('#warnignMessYesNoCh').modal('hide');
        };
        this.okAction = () => {
            angular.element('#warningMessCh').modal('hide');
        };
        this.focusId = null;
        this.subscriptionIdentifiers = [];
        this.domain.allAttachmentBarSettings = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);
        this.processParams = {};

        super.activate();

        this.domain.isShopFloorCh = ($state.current.name.includes('shopfloorexecution'));
        // for standalone this should always be true, from external need to set according to their rules
        this.domain.externalCreateFlag = (!this.domain.isShopFloorCh);

        this.domain.isChUpdating = false;
        this.domain.isChCreating = false;
        this.domain.userHasEditAccess = this.getUserHasEditAccess(this);
        this.domain.userHasViewAccessForChType = this.getUserHasViewAccessForChType(this);
        this.domain.relatedChTypeAllowsEdit = this.getChTypeAllowEdit(this);

        let menuMap = this.userData.menuAccessMap;
        this.domain.userCanViewProduct = menuMap.CHtsProduct503 && (menuMap.CHtsProduct503.accessType == 'E' || menuMap.CHtsProduct503.accessType == 'V');
        this.domain.userCanViewComplaint = menuMap.CHtsComplaint503 && (menuMap.CHtsComplaint503.accessType == 'E' || menuMap.CHtsComplaint503.accessType == 'V');
        this.domain.userCanViewEvaluation = menuMap.CHtsEvaluation503 && (menuMap.CHtsEvaluation503.accessType == 'E' || menuMap.CHtsEvaluation503.accessType == 'V');
        this.domain.userCanViewCCA = menuMap.CHtsCause503 && (menuMap.CHtsCause503.accessType == 'E' || menuMap.CHtsCause503.accessType == 'V');
        this.domain.userCanViewApprovals = menuMap.CHtsApprovals503 && (menuMap.CHtsApprovals503.accessType == 'E' || menuMap.CHtsApprovals503.accessType == 'V');
        this.domain.userCanViewClosure = menuMap.CHtsClosure503 && (menuMap.CHtsClosure503.accessType == 'E' || menuMap.CHtsClosure503.accessType == 'V');

        this.setReassignButton();

        if (this.$state.previousState.name.includes('nonconformance') && this.domain.currentGridResults
            && this.domain.currentChRecordIndex) {
            this.setRecord(this.domain.currentGridResults[this.domain.currentChRecordIndex], this.Scope);
        }
        if (!this.$state.previousState.name.includes('app.complainthandling')) {
            this.domain.clearOnStateChange();
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

        if (this.objectIsEmpty(menuMap.CHfrmChProcess502) || menuMap.CHfrmChProcess502.accessType == 'N') {
            $state.go(this.$state.previousState.name);
        }
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.domain.startMs) {
            this.domain.startMs = this.angularDataService.getStartMs();
        }
    }
    ngOnDestroy(): void {
        throw new Error("Method not implemented.");
    }
    ngAfterViewInit(): void {
        throw new Error("Method not implemented.");
    }

    onChSubscriptionLoginIdValueChanged(e: ValueChangedEvent, options) {
        options.setValue(e.value);
        this.dataChangedInGrid();
        options.data.isEdited = "T";
}
    
}