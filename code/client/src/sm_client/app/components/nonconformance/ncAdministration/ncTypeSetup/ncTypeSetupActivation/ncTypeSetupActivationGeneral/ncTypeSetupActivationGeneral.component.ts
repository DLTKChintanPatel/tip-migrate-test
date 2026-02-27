'use strict';
import { Component, OnDestroy, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';
import { NcTypeSetupActivationGeneralService } from './ncTypeSetupActivationGeneral.service';
import { NcTypeSetupService } from '../../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../../ncTypeSetupCommonController';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { showModal, hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'nc-type-setup-activation-general',
	templateUrl: './ncTypeSetupActivationGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        LoginIdFindFormComponent,
        TipAttributeDirectivesModule
    ],
  })
export class NcTypeSetupActivationGeneral extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    domain: NcTypeSetupDomain;
    prcOptions: any[];
    nmpOptions: any[];
    findFormField: string;
    screenIsViewOnly: boolean;
    revDate: any;
    messageDialogBoxService: MessageDialogBoxService;
    warningOkAction: Function;
    @ViewChild("generalActivationWarningMess") warningComponent: ElementRef;

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(ncTypeSetupActivationGeneralService: NcTypeSetupActivationGeneralService, ncTypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService,  public tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupActivationGeneral", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        this.prcOptions = [ {
            "id":   'P',
            "name": this.vari[0].PRODUCTION
        }, {
            "id":   'R',
            "name": this.vari[0].RECEIVING
        }, {
            "id":   'C',
            "name": this.vari[0].COMPLAINT
        } ];
        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
        this.findFormField = "";
        this.manageScreenAccess();
        // this.$stateParams = $stateParams;
        this.warningOkAction = () => {
            hideModal(this.warningComponent.nativeElement);
        };

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.manageScreenAccess();
        });

        this.loadData();
        // if (this.$stateParams.focus) {
        //     $('#' + this.$stateParams.focus).focus();
        // }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.ncType) {
            this.revDate = dateToFrmtDate(this.domain.ncType.revDate);
        }
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    typeSrClassEdit(val) {
        this.domain.setEditedNcType('typeSrClass', val);
        if (val != 'P') {
            this.domain.setNcTypeAndEditedType('appliesToIp', 'F');
        }
        if (val != 'R') {
            this.domain.setNcTypeAndEditedType('appliesToRi', 'F');
        }
    }
    activateSprEdit(val) {
        this.domain.setEditedNcType('activateSpr', val);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('dfltSupvr', '');
            this.domain.setNcTypeAndEditedType('dfltSupvrCc', '');
            this.domain.setNcTypeAndEditedType('autoAssignAuthorSpr', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignBuyerSpr', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignPlannerSpr', 'F');
            //Update code usage tab
            this.domain.ncType.fillDefSpr = 'F';
            this.domain.ncType.fillDefLocSpr = 'F';
            this.domain.ncType.fillDisSpr = 'F';
            this.domain.ncType.fillCcSpr = 'F';
            this.domain.ncType.fillPcSpr = 'F';
        }
    }
    activateNcaEdit(val) {
        this.domain.setEditedNcType('activateNca', val);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('moveCcaToCls', 'F');
            //variables outside controller
            this.domain.setNcTypeAndEditedType('dfltGrpWca', '');
            this.domain.setNcTypeAndEditedType('dfltGrpWcaCc', '');
            this.domain.setNcTypeAndEditedType('autoAssignAuthorWca', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignBuyerWca', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignPlannerWca', 'F');
            //Update code usage tab
            this.domain.ncType.fillCcWca = 'F';
            this.domain.ncType.fillCaWca = 'F';
        }
    }
    activatePreEdit(val) {
        this.domain.setEditedNcType('activatePre', val);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpdCc', '');
            this.domain.setNcTypeAndEditedType('autoAssignAuthorWpd', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignBuyerWpd', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignPlannerWpd', 'F');
            //Update code usage tab
            this.domain.ncType.fillDefWpd = 'F';
            this.domain.ncType.fillDefLocWpd = 'F';
            this.domain.ncType.fillDisWpd = 'F';
            this.domain.ncType.fillCcWpd = 'F';
            this.domain.ncType.fillPcWpd = 'F';
        }
    }
    activateDisEdit(val) {
        this.domain.setEditedNcType('activateDis', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('allowConfigUpdateNew', 'F');
        }
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWdCc', '');
            this.domain.setNcTypeAndEditedType('autoAssignAuthorWd', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignBuyerWd', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignPlannerWd', 'F');
            this.domain.setNcTypeAndEditedType('allowConfigUpdateWd', 'F');
            //Update code usage tab
            this.domain.ncType.fillCcWd = 'F';
            this.domain.ncType.fillDisWd = 'F';
        }
    }
    activateAppEdit(val) {
        this.domain.setEditedNcType('activateApp', val);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('autoAssignAuthorWa', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignBuyerWa', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignPlannerWa', 'F');
        }
    }

    activateClsEdit(val) {
        this.domain.setEditedNcType('activateCls', this.domain.ncType.activateCls);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcl', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWclCc', '');
            this.domain.setNcTypeAndEditedType('autoAssignAuthorWcl', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignBuyerWcl', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignPlannerWcl', 'F');
            this.domain.setNcTypeAndEditedType('autoAssignTaskplanWcl', 'F');

            this.domain.setNcTypeAndEditedType('allowConfigUpdateWcl', 'F');

            //continuing logic for autoAssignTaskplanWcl value change
            this.domain.autoAssignTaskplanWclEdit();
        }
    }

    allowMultipleWorkOrdersEdit(val) {
        this.domain.setEditedNcType('allowMultipleWorkOrders', val);//needed to set message
        if (val == 'T') { //set receiver checkboxes to false
            this.domain.setNcTypeAndEditedType('allowMultipleReceivers', 'F');
            this.domain.setNcTypeAndEditedType('adjustNcQtyToRiQty', 'F');
            this.domain.setNcTypeAndEditedType('autoAllocateRiSnTrace', 'F');
        } else { //set work order checkboxes to 'F'
            this.domain.setNcTypeAndEditedType('adjustNcQtyToWoQty', 'F');
            this.domain.setNcTypeAndEditedType('autoAllocateWoSn', 'F');
        }
    }

    allowMultipleReceiversEdit(val) {
        this.domain.setEditedNcType('allowMultipleReceivers', val);
        if (val == 'T') { //set work order checkboxes to 'F'
            this.domain.setNcTypeAndEditedType('allowMultipleWorkOrders', 'F');
            this.domain.setNcTypeAndEditedType('adjustNcQtyToWoQty', 'F');
            this.domain.setNcTypeAndEditedType('autoAllocateWoSn', 'F');
        } else { //set receiver checkboxes to 'F'
            this.domain.setNcTypeAndEditedType('adjustNcQtyToRiQty', 'F');
            this.domain.setNcTypeAndEditedType('autoAllocateRiSnTrace', 'F');
        }
    }
    
    activateDispositionManagerEdit(val) {
        this.domain.setEditedNcType('activateDispositionManager', val);
        if (val == 'T') { 
            this.domain.setNcTypeAndEditedType('activateTaskPlanningDis', 'F');
            this.domain.setNcTypeAndEditedType('fillCcWd', 'F');
            this.domain.setNcTypeAndEditedType('defLocValidate', 'O');
            this.domain.setNcTypeAndEditedType('processValidate', 'O');
            this.domain.setNcTypeAndEditedType('forceReferenceDesig', 'F');
            this.domain.setNcTypeAndEditedType('requireRefDesig', 'F');
            this.domain.setNcTypeAndEditedType('mustEnterInvestigation', 'N');
            this.domain.setNcTypeAndEditedType('forceCostOfQuality', 'F');
            this.domain.setNcTypeAndEditedType('typeDisPopup', 0);
            this.domain.setNcTypeAndEditedType('frcCmpltDisPop', 'F');
            this.domain.setNcTypeAndEditedType('frcDsplyDisPop', 'F');
        }
    }

    activateTaskPlanningDisEdit(val) {
        this.domain.setEditedNcType('activateTaskPlanningDis', val);
        if (val == 'T') { 
            this.domain.setNcTypeAndEditedType('activateDispositionManager', 'F');
        }
    }

    applyTaskPlanToEntireNcEdit(val) {
        this.domain.setEditedNcType('applyTaskPlanToEntireNc', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('consolidateTaskPlan', 'F');
        }
    }

    consolidateTaskPlanEdit(val) {
        this.domain.setEditedNcType('consolidateTaskPlan', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('applyTaskPlanToEntireNc', 'F');
        }
    }

    ncTypeBlur () {
        for (let row of this.domain.ncTypeListGridData) {
            if (row.typeCode === this.domain.ncType.typeCode) {
                this.warningMessage = this.vari[0].NC_TYPE_EXIST;

                this.warningOkAction = () => {
                    hideModal(this.warningComponent.nativeElement);
                    setTimeout(() => {
                        $('#ncTypeFld').focus();
                    }, 500);
                    this.domain.ncType.typeCode = "";
                };
                showModal(this.warningComponent.nativeElement);
            }
        }
    }

    preventWarningMessageClickOk () {
        let action = this.warningOkAction;
        this.warningOkAction = () => {
            hideModal(this.warningComponent.nativeElement);
        };
        action();
    }

    openLoginIdFindForm(): void {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }
        
    loginIdFindFormGridClickOK(rows: FindFormLoginIdDTO[]): void {
        this.domain.ncType.typeAdmin = rows[0].loginId;
        this.domain.setEditedNcType('typeAdmin', this.domain.ncType.typeAdmin);
    }

    cleanup ( eventType, transitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
