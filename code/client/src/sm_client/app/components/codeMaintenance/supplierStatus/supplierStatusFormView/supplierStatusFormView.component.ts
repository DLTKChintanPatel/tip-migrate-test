// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SupplierStatusFormViewService } from './supplierStatusFormView.service';
import { SupplierStatusDomain } from '../supplierStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import {CodeCreateRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeCreateRequestDTO.model";
import {CodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeUpdateRequestDTO.model";
import {SupplierStatusCodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierStatusCodeUpdateRequestDTO.model";
import {SupplierStatusCreateRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierStatusCreateRequestDTO.model";
import {prepareCheckboxParams} from "../../../../utils/dxUtils/dxCheckboxUtils";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'supplier-status-form-view',
    templateUrl: './supplierStatusFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class SupplierStatusFormView extends BaseComponentController implements OnInit, OnDestroy {
    supplierStatusFormViewService: SupplierStatusFormViewService;
    angularDataService: AngularDataService;
    domain: SupplierStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newSupplierStatusRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    mrpList = ["", "A", "D", "U"];
    pnAslStatusList = [
        { "id": null, "name": "" },
        { "id": 'Y', "name": "Y - " + this.vari[0].YES },
        { "id": 'N', "name": "N - " + this.vari[0].NO },
        { "id": 'P', "name": "P - " + this.vari[0].PREFERRED }
    ];
    isBUDeltekIntegrated: any;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(supplierStatusFormViewService: SupplierStatusFormViewService, angularDataService: AngularDataService,
        supplierStatusDomain: SupplierStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("supplierStatusFormView", angularDataService, navigationService, supplierStatusDomain, tipSharedService);

        this.supplierStatusFormViewService = supplierStatusFormViewService;
        this.domain = supplierStatusDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.isBUDeltekIntegrated = this.getBUIntegratedInterfaceInfo("DELTEK");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        let warningMessage = "";

        if (!this.record.statusCode) {
            warningMessage = this.vari[0].ENTER_MRP_STATUS;
        }
        else if (!this.record.supplierStatus) {
            warningMessage = this.vari[0].ENTER_SUPPLER_STATUS;
        }
        else if (this.isBUDeltekIntegrated && this.record.appliesToPart && !this.record.pnAslStatus){
            warningMessage = this.vari[0].ENTER_PN_ASL_STATUS;
        }
        if (warningMessage != "") {
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }

        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        if (!this.domain.newRecord) {
            this.updateRecord()
        } else {
            this.createRecord();
        }
    }

    createRecord() {
        let params : SupplierStatusCreateRequestDTO = {
            "statusCode":         this.record.statusCode,
            "statusDesc":         this.record.statusDesc,
            "loginId":            this.userData.loginId,
            "supplierStatus":     this.record.supplierStatus,
            "appliesToSupplier":  this.record.appliesToSupplier,
            "appliesToPart":      this.record.appliesToPart,
            "appliesToCommodity": this.record.appliesToCommodity,
            "pnAslStatus":        this.record.pnAslStatus,
            "businessUnit":       this.userData.businessUnit
        };

        this.supplierStatusFormViewService.createSupplierStatus( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateSupplierStatus: ', data );
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].SUPPLIER_STATUS);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    let srValidStatusRecord = data.srValidStatus;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(srValidStatusRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(srValidStatusRecord);
                    this.domain.clearFlags();
                }
            } );
    }

    updateRecord() {
        let params : SupplierStatusCodeUpdateRequestDTO = {
            "statusCode":         this.record.statusCode,
            "statusDesc":         this.record.statusDesc,
            "loginId":            this.userData.loginId,
            "supplierStatus":     this.record.supplierStatus,
            "appliesToSupplier":  this.record.appliesToSupplier,
            "appliesToPart":      this.record.appliesToPart,
            "appliesToCommodity": this.record.appliesToCommodity,
            "pnAslStatus":        this.record.pnAslStatus,
            "businessUnit":       this.userData.businessUnit
        };

        this.supplierStatusFormViewService.updateSupplierStatus( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateSupplierStatus: ', data );
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].SUPPLIER_STATUS);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    let srValidStatusRecord = data.srValidStatus;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(srValidStatusRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(srValidStatusRecord);
                    this.domain.clearFlags();
                }
            } );
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.supplierStatus == record.supplierStatus;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    isSupplierStatusFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || this.domain.newRecord != true;
    }

    isFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || (!this.domain.isBuIndependent()
            && !this.domain.isNewRecord() && this.record.businessUnit != this.userData.businessUnit)
    }

    // getBUIntegratedInterfaceInfo(mrpType) {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit
    //     };

    //     return this.supplierStatusFormViewService.getIntegratedInterfaceInformation(params)
    //         .subscribe(data => {
    //             if (data.message) {
    //                 this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
    //                 return false;
    //             } else {
    //                 return data.interfaceProfileToBuDTO.find(x => x.mrpType == mrpType) ? true : false;
    //             }
    //     });
    // }
}
