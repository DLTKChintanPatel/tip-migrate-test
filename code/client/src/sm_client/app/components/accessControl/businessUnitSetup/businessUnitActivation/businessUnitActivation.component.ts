import { Component, OnInit, ViewChild, OnDestroy } from "@angular/core";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationTemplateFindFormComponent } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { ReassigneeFindFormComponent } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { BusinessUnitSetupDomain } from "../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "../businessUnitSetupCommon.controller";
import { BusinessUnitActivationService } from "./businessUnitActivation.service";

@Component({
    selector: 'business-unit-activation',
    templateUrl: './businessUnitActivation.html',
})
export class BusinessUnitActivationComponent extends BusinessUnitSetupCommonController implements OnInit, OnDestroy {
    
    screenIsViewOnly: boolean;
    agencyCodeList: any;
    currentBuType: string;
    modalType: string;
    fromModuleScreen: string;
    thisContext: any; // storing this for reassignee find form
    

    reassigneeFindForm  = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
    this.reassigneeFindForm.componentSetter(element);
    }

    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(element: NotificationTemplateFindFormComponent) {
    this.notificationTemplateFindForm.componentSetter(element);
    }


    constructor(private businessUnitActivationService: BusinessUnitActivationService
        ,public domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService,
         businessUnitSetupService: BusinessUnitSetupService) {

        super("businessUnitActivation", domain, tipSharedService, businessUnitSetupService);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService( this.domain, 'RECORD_CHANGED', () => {
            this.loadData();
        } );

        this.subscribeToEventQueueService( this.domain, 'CANCEL_DATA',  () => {
            this.loadData();
        } );
    }

    ngOnDestroy(): void {
        super.onDestroy();

    }

    onConstructor(): void {
        super.activate();
        this.loadData();
        this.thisContext = this;
    }



    loadData(): void {
        this.loadInit();
        this.screenIsViewOnly = false;
        if (this.domain.currentBuRecord) {
            this.setScreenAcess();
        } else {
            this.screenIsViewOnly = true;
        }
        if (!this.domain.currentBuRecord.escLevelLimit || this.domain.currentBuRecord.escLevelLimit < 0) {
            this.domain.currentBuRecord.escLevelLimit = 0;
        }
    }

    setScreenAcess(): void {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
    }

    escLevelLimitBlurred (): void {
        if (!this.domain.currentBuRecord.escLevelLimit || this.domain.currentBuRecord.escLevelLimit < 0) {
            this.domain.currentBuRecord.escLevelLimit = 0;
        }
        this.dataModified();
    }

    loadInit(): void {
        // this.agencyCodeList = [ "D","LB","LD","LH","UN","0","1","2","3","4","5","6","7","8","9"];
        this.agencyCodeList = {
            '':   "",
            "D":  "D (Code Cage)",
            "LB": "LB (ANSI TI.220)",
            "LD": "LD (DoDAAC)",
            "LH": "LH (EHIBCC)",
            "UN": "UN (DUNS)",
            "0":  "0 (EAN.UCC)",
            "1":  "1 (EAN.UCC)",
            "2":  "2 (EAN.UCC)",
            "3":  "3 (EAN.UCC)",
            "4":  "4 (EAN.UCC)",
            "5":  "5 (EAN.UCC)",
            "6":  "6 (EAN.UCC)",
            "7":  "7 (EAN.UCC)",
            "8":  "8 (EAN.UCC)",
            "9":  "9 (EAN.UCC)"
        };

        if (this.domain.currentBuRecord) {
            if (this.domain.currentBuRecord.buIsMasterBu && this.domain.currentBuRecord.buIsMasterBu == "T") {
                this.currentBuType = "MASTER";
            } else if (this.domain.currentBuRecord.parentBu && this.domain.currentBuRecord.parentBu != null && this.domain.currentBuRecord.parentBu != "") {
                this.currentBuType = "CHILD";
            } else {
                this.currentBuType = "STANDALONE";
            }
        }
    }

    timeChargingModified(): void {
        if (this.domain.currentBuRecord.activateTimeCharging != 'T') {
            this.domain.currentBuRecord.allowMultiTime = 'F';
            this.domain.currentBuRecord.allowClockMultipleOp = 'F';
            this.domain.currentBuRecord.gBusinessUnitExt.sendLaborChargingDataExt = 'F';
        }
        this.dataModified();
    }

    showClockWarningMessage(): void {
        if (this.domain.currentBuRecord.allowClockMultipleOp == 'T') {
            this.tipSharedService.messageDialogBoxAngularService.show(this.vari[0].ACTIVATE_MULTI_CLOCK_WARNING, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        this.domain.currentBuRecord.allowClockMultipleOp = 'F';
                    } else if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.dataModified();
                    }
                });
        }
    }

    //Find Form Start
    openApprovalGroupFindForm(modalType: string): void {
        this.modalType = modalType;
        if (modalType == 'APPROVAL_FIND_FORM') {
            // openPersonApprovalGroupModal(this, "APPROVAL_FIND_FORM", true); // to do
            this.fromModuleScreen = 'APPROVAL_FIND_FORM';
            this.reassigneeFindForm.loadComponent().then(element => {
                element.showPersonApprovalFindForm(true);
            })
        } else if (modalType == 'ESC_LIMIT_EXC_CONTACT') {
            // openPersonApprovalGroupModal(this, "ESC_LIMIT_EXC_CONTACT", false);
            this.fromModuleScreen = 'ESC_LIMIT_EXC_CONTACT';
            this.reassigneeFindForm.loadComponent().then(element => {
                element.showPersonApprovalFindForm(false);
            })
        }
    }

    approvalGroupClickOk(selectedRowData): void {
        if (this.modalType == 'APPROVAL_FIND_FORM') {
            if (selectedRowData && selectedRowData.apprGrp) {
                this.domain.currentBuRecord.approvalGroup = selectedRowData.apprGrp;
                this.dataModified();
            }
        } else if (this.modalType == 'ESC_LIMIT_EXC_CONTACT') {
            this.domain.currentBuRecord.escLimitExcContact = selectedRowData;
            this.dataModified();
        }
    }

    controlInspectionsAtMbuModified(): void {
        this.domain.isControlInspectionsAtMbuModified = true;
        this.dataModified();
    }
    openNotificationTemplateFindForm() {
        // openNotificationTemplateFindForm(this, 'SFE', this.enums.SFE_ACTION_ITEM_EMAIL_TEMPLATE);
        this.notificationTemplateFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    notificationTemplateGridClickOK(template): void {
        if (template) {
            this.domain.currentBuRecord.gBusinessUnitExt.sfeActionItemEmailTemplate = template.description;
            this.dataModified();
        }
    }

    externalLinkIsEnalbled(): void {
        if (this.domain.currentBuRecord.gBusinessUnitExt.enableExternalLink == "T") {
            this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage("ALERT_MESSAGE_FOR_ENABLE_EXTERNAL_LINK"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        this.dataModified();
    }
}