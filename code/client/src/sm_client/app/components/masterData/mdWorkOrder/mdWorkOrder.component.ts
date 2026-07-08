import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, viewChild, ChangeDetectorRef, effect } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MdWorkOrderDomain, WorkOrderQueryResultMod } from "./mdWorkOrder.domain";
import { MdWorkOrderService } from "./mdWorkOrder.service";
import { MdWorkOrderCommonController } from "./mdWorkOrderCommon.controller";
import $log from 'hlog';
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { SaveWorkOrderDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveWorkOrderDataRequestDTO.model";
import { WorkOrderQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import lodash from "lodash";
import { TipAuditTrailComponent } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { TipNavigationBarComponent } from "../../tipBasicComponents/tip-nav-bar/tip-nav-bar.component";
import { CapitalizeDirective } from "src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive";

@Component({
    selector: 'md-work-order',
    templateUrl: './mdWorkOrder.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipAuditTrailComponent,
        TipNavigationBarComponent,
        CapitalizeDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class  MdWorkOrderComponent extends MdWorkOrderCommonController implements OnInit, OnDestroy {

    // Signal-based ViewChild
    auditTrailComponent = viewChild(TipAuditTrailComponent);

    constructor(
        public readonly mdWorkOrderService: MdWorkOrderService,
        public readonly domain: MdWorkOrderDomain,
        readonly tipSharedService: TipSharedService,
        protected readonly router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super('mdWorkOrder', domain, tipSharedService, router);

        // Effect to handle audit trail component initialization
        effect(() => {
            const element = this.auditTrailComponent();
            if (element) {
                this.domain.auditTrailComponent.componentSetter(element);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        if (objectIsEmpty(this.domain.sfeSetup)) {
            this.getMdSetup();
        }
        if (this.domain.loadPriorityList) {
            this.getSfeWorkOrderPriorityList();
        }
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.domain.allAttachmentBarComponents = [];
        this.getBUIntegratedInterfaceInfo("ORACLE").then(data => {
            this.domain.isBUOracleERPIntegrated = data;
        });
        this.domain.screenIsViewOnly = false;

        if (this.tipSharedService.navigationService.getCurrentParams().accessType) {
            this.domain.accessType = this.tipSharedService.navigationService.getCurrentParams().accessType;
        }

        let mdMenuAccess = this.userData &&  this.userData.menuAccessMap.MDfrmWorkOrder953
            ? this.userData.menuAccessMap.MDfrmWorkOrder953.accessType : "N";

        let sfeMenuAccess = this.userData && this.userData.menuAccessMap.SFEfrmGWorkOrders822
            ? this.userData.menuAccessMap.SFEfrmGWorkOrders822.accessType : "N";

        //As work order menu item can be accessed from both sfe and md
        //that's why if both the access is restricted, then redirect to the error state
        if (mdMenuAccess == "N" && sfeMenuAccess == "N") {
            this.warningMessage = this.lang().NOT_AUTHORIZED;
            this.navigate(['error'], { queryParams: { "data": this.warningMessage } });
        }
        if (this.domain.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        }

        //Moved this code to woQuery.controller
        // this.domain.screenIsViewOnly = false;
        // if ( this.userData.menuAccessMap.MDfrmWorkOrder953.accessType == "V" || !this.userData.menuAccessMap.MDfrmWorkOrder953.accessType ) {
        //     this.domain.screenIsViewOnly = true;
        //     if ( !this.userData.menuAccessMap.MDfrmWorkOrder953 ) {
        //         this.warningMessage = this.lang().NOT_AUTHORIZED_ROUTING;
        //         this.navigate(['error'], { "data": this.warningMessage });
        //     }
        // }

    }

    navigateToListTab(): void {
        this.navigate(['/app/masterdata/mdworkorder/wolist']);
    }

    navigateToWorkOrderTab(): void {
        this.navigate(['/app/masterdata/mdworkorder/workorder']);
    }
    isHidden(){
        if(this.tipSharedService.stateInfoService.getCurrentState() == '/app/masterdata/mdworkorder/wolist' || this.tipSharedService.stateInfoService.getCurrentState() == '/app/masterdata/mdworkorder/woquery'){
            return true;
        }else{
            return false;
        }
    }
    navigationClicked(data): void {
        this.selectGridRow(data)
    }
    selectGridRow(data): void {
        if (data.index > -1) {
            // this.unlockNc(this.domain.ncData.ncsn);
            this.domain.currentWoRecordIndex = data.index;
            // REL20: the navigation bar is now also shown on the List tab. When navigating there,
            // drive the list grid so the highlighted/selected row moves with navigation; the grid's
            // selection handler (listGridSelect) sets the current record. On detail tabs there is no
            // list grid, so set the record directly.
            if (this.tipSharedService.stateInfoService.getCurrentState().includes('wolist')) {
                this.domain.dispatchEvent("WO_LIST_NAVIGATE");
            } else {
                this.setCurrentRecord(this.domain.getListGridHeaderPageResults()[data.index]);
                this.domain.dispatchEvent("WO_RECORD_CHANGED");
            }
        }
    }
    allowPrev(): boolean {
        return !this.domain.recordEdited
    }

    allowNext(): boolean {
         return !this.domain.recordEdited
    //   if (!this.domain.currentGridResults || this.domain.recordEdited) {
    //       return false;
    //   }
    //   return this.domain.gridStateInfo.selectedHeaderRowIndex < (this.domain.currentGridResults.length - 1);
    }

    allowCreate(): boolean {
        return !this.domain.recordEdited;
    }

    allowDelete(): boolean {
             return !this.domain.recordEdited &&
             this.domain.currentGridResults &&
             this.domain.currentGridResults.length > 0 &&
             this.domain.selectedListRow &&
             Object.keys(this.domain.selectedListRow).length > 0;
    }

    allowCopy(): boolean {
        let result = true;
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    createWorkOrder(): void {
        this.domain.selectedListRow = {};
        //this.domain.currentGridResults = [];
        this.domain.newRecord = true;
        this.domain.alreadyCreated = false;
        this.domain.dispatchEvent('WORK_ORDER_CREATE');
        this.navigateToWorkOrderTab();
        this.domain.recordEdited = true;
        this.domain.isGridUninitializedAfterRecordCreation = true

    }

    deleteWorkOrder(confirm?: boolean): void {
        if (confirm) {
            let params: WorkOrderQueryRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "workOrder":    this.domain.selectedListRow.workOrder
            };
            this.mdWorkOrderService.deleteWorkOrderData(params)
                .subscribe(data => {
                    $log.info('workOrderList: ', data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                         let deletedWorkOrder = this.domain.selectedListRow.workOrder;
                        let index = this.domain.originalGridData.indexOf(this.domain.selectedListRow);
                        if (index >= 0) {
                            this.domain.originalGridData.splice(index, 1);
                        }
                        this.domain.currentGridResults.splice(this.domain.currentWoRecordIndex, 1);
                       if (this.domain.currentGridResults.length == 0) {
                              this.domain.currentWoRecordIndex = -1;
                              this.domain.selectedListRow = {};
                          } else {
                              if (this.domain.currentWoRecordIndex >= this.domain.currentGridResults.length) {
                                  this.domain.currentWoRecordIndex = 0;
                              }
                              this.selectWoGridRow(this.domain.currentWoRecordIndex);
                          }
                          this.domain.setDeletionPerformed(true, deletedWorkOrder);
                          this.domain.dispatchEvent('RELOAD_WO_LIST');
                          this.navigateToListTab();
                    }
                    this.cdr.markForCheck();
                });
        } else {
            let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(
                (response) => {
                    if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.deleteWorkOrder(true);
                    }
                }
            )

        }
    }

    saveWorkOrder(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent('WORK_ORDER_SAVE');
        });
    }

    cancelWorkOrder(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.recordEdited = false;
            this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentWoRecordIndex];
            if ( this.domain.selectedListRow) {
                this.domain.selectedListRow.orderQty = null;
                this.domain.selectedListRow.woPriority = null;
                this.domain.selectedListRow.woOffset = null;
                this.domain.selectedListRow.partStdCost = null;
                this.domain.selectedListRow.actualCost = null;
                this.domain.selectedListRow.totalIncurredCost = null;
                this.domain.selectedListRow.auditTrailRevision = null;
                this.domain.selectedListRow.planNumber = null;
                this.domain.selectedListRow.planRevision = null;
            }

            this.domain.dispatchEvent('WORK_ORDER_CHANGED');

            this.getWorkOrderData();
        });
    }

    getWorkOrderData(): void {
        if ( this.domain.selectedListRow &&  this.domain.selectedListRow.workOrder) {
            let queryParams: WorkOrderQueryRequestDTO = {
                "businessUnit": this.userData.businessUnit ? this.userData.businessUnit : null,
                "workOrder":    this.domain.selectedListRow.workOrder
            };
            let promise1 = firstValueFrom(this.mdWorkOrderService.getWOQueryResult(queryParams)).then(data => {
                $log.info("getWOQueryResult: ", data);
                let workOrderQueryResult = {};
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.workOrderQueryResult == null || data.workOrderQueryResult.length == 0) {
                        workOrderQueryResult = {};
                    } else {
                        workOrderQueryResult = data.workOrderQueryResult[0];
                        if (workOrderQueryResult == null) {
                            workOrderQueryResult = {};
                        }
                    }
                }
                return workOrderQueryResult;
            });
            promise1.then(workOrderQueryResult => {
                let params: WorkOrderRequestDTO  = {
                    "businessUnit": this.userData.businessUnit,
                    "workOrder":    this.domain.selectedListRow.workOrder
                };
                this.mdWorkOrderService.getWorkOrder(params).subscribe(data => {
                    $log.info('getWorkOrder: ', data);
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.workOrder == null) {
                            data.workOrder = {};
                        }
                        this.domain.selectedListRow = {
                            ...workOrderQueryResult,
                            ...data.workOrder
                        };
                        this.convertDates(this.domain.selectedListRow);
                        this.domain.currentGridResults[this.domain.currentWoRecordIndex] = lodash.cloneDeep(this.domain.selectedListRow);
                        this.domain.dispatchEvent('WORK_ORDER_CHANGED');
                    }
                    this.cdr.markForCheck();
                });
            });
        } else {
            this.domain.selectedListRow = {};
            this.domain.dispatchEvent('WORK_ORDER_CHANGED');
            this.cdr.markForCheck();
        }
    }

    getSfeWorkOrderPriorityList(): void {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit,
        };
        this.mdWorkOrderService.getSfeWorkOrderPriorityList(params).subscribe(data => {
            $log.info('getWorkOrder: ', data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.sfeWorkOrderPriorityList = data.sfeWorkOrderPriorityList;
                this.domain.sfeWoPriorities = data.sfeWorkOrderPriorityList;
                if (this.domain.sfeWorkOrderPriorityList == null) {
                    this.domain.sfeWorkOrderPriorityList = [];
                }
                this.domain.sfeWorkOrderPriorityList = this.domain.sfeWorkOrderPriorityList.map(pr => pr.priority);
                this.domain.sfeWorkOrderPriorityList.unshift("");
                this.domain.loadPriorityList = false;
            }
            this.cdr.markForCheck();
        });
    }

    convertDates( elem ) {
        if ( elem.adddate ) {
            elem.adddate = new Date(elem.adddate);
        }
        if ( elem.jobdate ) {
            elem.jobdate = new Date(elem.jobdate);
        }
        if ( elem.schCompleteDate ) {
            elem.schCompleteDate = new Date(elem.schCompleteDate);
        }
        if ( elem.configEffDate ) {
            elem.configEffDate = new Date(elem.configEffDate);
        }
        if ( elem.dateModifiedRouting ) {
            elem.dateModifiedRouting = new Date(elem.dateModifiedRouting);
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    selectWoGridRow(index: number): void {
        if (index > -1) {
            this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentWoRecordIndex]);
        } else {
            this.domain.selectedListRow = {};
        }
    }

    setCurrentRecord(rowData: WorkOrderQueryResultMod): void {
        $log.info("setSelectedWorkOrderData");
        this.domain.currentWoRecordIndex = this.domain.currentWoRecordIndex;
        this.domain.selectedListRow = rowData;
        this.domain.setSelectedListRow(rowData);
        this.domain.dispatchEvent('WO_RECORD_CHANGED');
        //this.setHeaderInfo( rowData, this );
    }

    reactiveWorkOrder(): void {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().WORK_ORDER);
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.domain.selectedListRow.rstatus = "A";
                    let params: SaveWorkOrderDataRequestDTO = {
                        "businessUnit":        this.userData.businessUnit,
                        "isNew":               false,
                        "workOrderRecord":     this.convertDatesForServer(this.domain.selectedListRow),
                        "skipSpecificRouting": true
                    };
                    this.mdWorkOrderService.saveOrUpdateWorkOrderData(params).subscribe(data => {
                        if (data.message) {
                            let warningMessage = data.message;
                            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            let reactivatedWorkOrder = this.domain.selectedListRow.workOrder;
                            let index = this.domain.originalGridData.indexOf(this.domain.selectedListRow);
                            if (index >= 0) {
                                this.domain.originalGridData.splice(index, 1);
                            }
                            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                                let rowIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
                                if (rowIndex > -1) {
                                    this.domain.currentGridResults.splice(rowIndex, 1);
                                }
                            }
                            this.domain.selectedListRow = {};
                            this.domain.setDeletionPerformed(true, reactivatedWorkOrder);
                            this.domain.dispatchEvent('RELOAD_WO_LIST');
                            this.navigate(['/app/masterdata/mdworkorder/wolist']);
                        }
                        this.cdr.markForCheck();
                    });
                }
            });
    }

    allowApprovalTab(): boolean {
        if (this.domain.selectedListRow && this.domain.selectedListRow.planNumber) {
            return true;
        } else {
            return false;
        }
    }

    getMdSetup(): void {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        this.mdWorkOrderService.getSFEPwAdmin(params)
            .subscribe(data => {
                this.domain.sfeSetup = data.sfePwAdmin;
                this.cdr.markForCheck();
            });
    }

    showWoAuditTrails(): void {
        this.domain.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("G", this.domain.selectedListRow.workOrder, this.domain.selectedListRow.businessUnit);
            })
    }

}
