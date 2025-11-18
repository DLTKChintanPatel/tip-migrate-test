import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RepairOrderFormViewService } from './repairOrderFormView.service';
import { RepairOrderDomain } from '../repairOrder.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { StateTransitionInfo } from '../../../baseComponent.controller';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { RepairOrderCommonController } from '../repairOrderCommon.controller';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { RepairOrderCloseCheckRequestDTO } from 'src/sm_client/app/common/dataservice/dto/repairOrderCloseCheckRequestDTO.model';
import { GRepairOrders } from 'src/sm_client/app/common/dataservice/domain/gRepairOrders.model';
import { RepairOrderUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/repairOrderUpdateRequestDTO.model';
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@Component({
    selector: 'repair-order-form-view',
    templateUrl: './repairOrderFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        CustomerFindFormComponent,
        PartNumberFindFormComponent,
        TipAttachmentBarModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        TipTrimSpaceDirective
    ]
})
export class RepairOrderFormView extends RepairOrderCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    domain: RepairOrderDomain;
    navigationService: NavigationService;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent: CustomerFindFormComponent;
	@ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    record: GRepairOrders;

    constructor(private repairOrderFormViewService: RepairOrderFormViewService, repairOrderDomain: RepairOrderDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("repairOrderFormView", repairOrderDomain, tipSharedService, router)

        this.domain = repairOrderDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain.record = this.domain.getNewRecord(this.userData);
        this.domain.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        if (this.domain.currentSelectedRecord && !this.domain.recordEdited) {
            this.setRecord();
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setRecord() {
        let tempRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.convertDataForUI(tempRecord);
        this.record = tempRecord;
    }

    checkClose() {
        let params: RepairOrderCloseCheckRequestDTO = {
            "repairNumber": this.record.repairNumber,
            "businessUnit": this.record.businessUnit
        };
        this.repairOrderFormViewService.checkRepairOrderClose( params )
            .subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newWarning = data.results;
                    let emitMess = "";
                    for ( var i = 0; i < newWarning.length; i++ ) {
                        emitMess = emitMess + newWarning[i] + "\n";
                    }
                    this.messageDialogBoxService.show(emitMess, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } );
    }

    openPartNumberFindForm() {
        if (!this.domain.viewOnly && this.record.RStatus != 'I' && this.record.businessUnit == this.userData.businessUnit) {
            this.partNumberFindFormComponent.showFindForm();
        }
    }
     
    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        if (rows && rows[0].partNumber) {
            this.record.partNumber = rows[0].partNumber;
        }
    }

    openCustomerFindForm() {
        if (!this.domain.viewOnly && this.record.RStatus != 'I' && this.record.businessUnit == this.userData.businessUnit) {
            this.customerFindFormComponent.showFindForm();
        }
    }
     
    customerFindFormGridClickOK(rows: CustomerFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].customer) {
            this.record.customerNumber = rows[0].customer;
        }
    }

    isCheckRepairOrderCloseDisabled() {
        return this.domain.viewOnly || !this.domain.currentSelectedRecord  || (this.domain.currentSelectedRecord && this.domain.recordEdited == true);
    }

    triggerSave() {
        if (this.record.repairNumber && this.record.repairNumber != "") {
            if (this.record.partNumber && this.record.partNumber != "") {
                if (this.record.quantity !== null && this.record.quantity !== undefined && !isNullOrEmpty(this.record.quantity)) {
                    if (this.record.quantity > 0) {
                        this.angularDataService.addMRUEntry( "partNumberMRU", this.record.partNumber );
                        if (this.record.customerNumber && this.record.customerNumber != "") {
                            this.angularDataService.addMRUEntry( "customerNumberMRU", this.record.customerNumber );
                        }
                        this.saveData();
                    } else {
                        this.messageDialogBoxService.show(this.vari[0].QUANTITY_CANNOT_BE_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus('quantity');
                        });
                    }
                } else {
                    this.messageDialogBoxService.show(this.vari[0].ENTER_QUANTITY, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.doFocus('quantity');
                    });
                }
            } else {
                this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_PART_NUMBER, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus('partNumber');
                });
            }
        } else {
            this.messageDialogBoxService.show(this.vari[0].ENTER_REPAIR_NUMBER, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('repairNumber');
            });
        }
    }

    saveData() {
        let saveRecord = lodash.cloneDeep(this.record);
        this.convertDataForServer(saveRecord);

        let params: RepairOrderUpdateRequestDTO = {
            "isNew":             this.domain.newRecord,
            "repairOrderRecord": saveRecord,
            "businessUnit":      this.userData.businessUnit
        };

        this.repairOrderFormViewService.saveUpdateRepairOrder(params)
            .subscribe(data => {
                if ( data.message ) {
                    if ( data.message == "DUPLICATE_REPAIR_ORDER" ) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus('repairNumber');
                        });
                    } else if (data.message == 'ENTER_VALID_PART_NUMBER') {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus('partNumber');
                        });
                    } else {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.repairOrderRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data.repairOrderRecord);
                    this.setRecord();
                    this.domain.clearFlags();
                }
            });
    }

    filterBy(record: GRepairOrders, item: GRepairOrders) {
        return item.repairNumber == record.repairNumber && record.businessUnit == record.businessUnit;
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    recordChanged(record: GRepairOrders) {
        // this.domain.dispatchEvent('REPAIR_ORDER_WORK_ORDER_RECORD_CHANGED');
        this.domain.record = record;
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
