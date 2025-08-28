// LINT_TAG FDDE3FC7D88ACD5F32A7BD1474732F9D9C457565E547B8EF6C372D2FA38FF700
'use strict';
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AssetRepairQueryService } from './assetRepairQuery.service';
import { AssetRepairDomain } from '../assetRepair.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { AssetRepairRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetRepairRequestDTO.model';
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';
import { CategoryCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.component';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';

@Component({
	selector: 'asset-repair-query',
	templateUrl: './assetRepairQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    LoginIdFindFormModule,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    LoginIdFindFormComponent,
    WorkOrderFindFormComponent,
    AssetNumberFindFormComponent,
    PoNumberFindFormComponent,
    CategoryCodeFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent
  ]
})

export class AssetRepairQuery extends BaseComponentController implements OnInit, OnDestroy {
    assetRepairQueryService: AssetRepairQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetRepairDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    workOrderMRUValues: string[];
    toolQueryFieldName: string;
    assetNumber: string;
    assetNumberChanged: boolean;
    
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(CategoryCodeFindFormComponent) categoryFindFormComponent: CategoryCodeFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindForm: PoNumberFindFormComponent;
    
    constructor(assetRepairQueryService: AssetRepairQueryService, angularDataService: AngularDataService, assetRepairDomain: AssetRepairDomain, 
        messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("assetRepairQuery", angularDataService, navigationService, assetRepairDomain, tipSharedService);
        this.assetRepairQueryService = assetRepairQueryService;
        this.domain = assetRepairDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.assetNumber = "";
        this.assetNumberChanged = false;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            console.log( 'recordChanged' );
        });

        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openLoginIdFindForm() {
        this.loginIdFindFormComponent.showFindForm();
    }
    loginIdFindFormGridClickOK(rowData: LoginIdFindFormEvent) {
        this.domain.queryData.loginid = rowData[0].loginId;
    }
    openWorkOrderFindForm() {
        this.workOrderFindFormComponent.showFindForm();
    }
    workOrderFindOkClicked(rowData: WorkOrderFindFormEvent) {
        this.domain.queryData.workOrder = rowData.workOrder;
    }
    openCategoryCodeFindForm() {
        this.categoryFindFormComponent.showFindForm("CA");
    }
    categoryCodeFindFormGridClickOK(rowData) {
        this.domain.queryData.categoryCode = rowData[0].category;
    }

    openPoNumberFindForm() {
        this.poNumberFindForm.showFindForm(this, false);
    }

    poNumberFindFormGridClickOK(rows: PoNumberFindFormEvent) {
        this.domain.queryData.purchaseOrder = rows[0].poNumber;
    }

    openToolNumberFindForm(fieldName: string) {
        this.toolQueryFieldName = fieldName;
        let gtData = {
            "readOnly":      this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T',
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList
        };
        this.assetNumberFindFormComponent.showFindForm(false, gtData);
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        this.domain.queryData[this.toolQueryFieldName] = rows.selectedRows[0].toolNum;
    }

    assetNumberChange() {
        if(this.assetNumber !== this.domain.queryData.toolNum) {
            this.assetNumber = this.domain.queryData.toolNum;
            this.assetNumberChanged = true;
        } else {
            this.assetNumberChanged = false;
        }
    }

    validateAssetNumber() {
        this.assetNumberChange();
        if (this.domain.queryData.toolNum && this.assetNumberChanged) {
            let params : GtMasterRequestDTO = {
                "toolNum":      this.domain.queryData.toolNum,
                "businessUnit": this.userData.businessUnit,
                "RStatus":      "A"
            };
            this.assetRepairQueryService.getGTMasterRecord(params).subscribe(data => {
                if (data) {
                    if (this.userData.gtData.stockRoomList.findIndex(item => item.gtype == data.gtype && item.stockRoom == data.stockRoom) == -1) {
                        let warningMessage = this.vari[0].CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                $('#repairAssetNumber').focus();
                            }, 100);
                        });
                    } else if (this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T' && (data.gtype != this.userData.gtData.gtype || data.stockRoom != this.userData.gtData.stockRoom)) {
                        let warningMessage = this.vari[0].CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                $('#repairAssetNumber').focus();
                            }, 100);
                        });
                    }
                } else {
                    let warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_ASSET_NUMBER;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            $('#repairAssetNumber').focus();
                        }, 100);
                    });
                }
            });
        }
    }

    queryData() {
        console.log( 'queryData' );
        if (this.domain.queryData.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
        let repairStartDate = dateToFrmtDate(this.domain.queryData.repairStartDate);
        let repairEndDate = dateToFrmtDate(this.domain.queryData.repairEndDate);
        let params : AssetRepairRequestDTO = {
            "toolNum":         this.domain.queryData.toolNum,
            "workOrder":       this.domain.queryData.workOrder,
            "repairStartDate": repairStartDate,
            "repairHrs":       this.domain.queryData.repairHrs,
            "repairEndDate":   repairEndDate,
            "repairCost":      this.domain.queryData.repairCost,
            "repairCode":      this.domain.queryData.repairCode,
            "loginid":         this.domain.queryData.loginid,
            "ncsn":            this.domain.queryData.ncsn,
            "repairedBy":      this.domain.queryData.repairedBy,
            "gtype":           this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T'
                ? this.userData.gtData.gtype : null,
            "categoryCode":     this.domain.queryData.categoryCode,
            "purchaseOrder":    this.domain.queryData.purchaseOrder,
            "replaceByToolNum": this.domain.queryData.replaceByToolNum,
            "RStatus":          this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "ncRequired":       this.domain.queryData.ncRequired ==  true ? 'T' : this.domain.queryData.ncRequired == false ? 'F' : null,
            "replaceAction":    this.domain.queryData.replaceAction == true ? 'T' : this.domain.queryData.replaceAction == false ? 'F' : null            
        };
        this.assetRepairQueryService.getAssetRepairList( params )
            .subscribe( data => {
                console.log( 'listAssetRepair: ', data );
                if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data?.gtRepairList;
                    this.domain.gridSettings = {};
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
