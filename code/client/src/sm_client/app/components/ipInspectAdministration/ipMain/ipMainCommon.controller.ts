
import lodash from "lodash";
import { IPInspectDetailRequestDTO } from "src/sm_client/app/common/dataservice/dto/iPInspectDetailRequestDTO.model";
import { IPInspectionResponseDTO } from "src/sm_client/app/common/dataservice/dto/iPInspectionResponseDTO.model";
import { IpRecordDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipRecordDeleteRequestDTO.model";
import { IpReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipReverseRequestDTO.model";
import { IPWorkOrderSerialListRequestDTO } from "src/sm_client/app/common/dataservice/dto/iPWorkOrderSerialListRequestDTO.model";
import { SerialDTO } from "src/sm_client/app/common/dataservice/dto/serialDTO.model";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { copyProperties } from "src/sm_client/app/utils/objectUtils";
import BaseComponentController from "../../baseComponent.controller";
import { IpMainDomain } from "./ipMain.domain";
import { IpMainService } from "./ipMain.service";




export class IpMainCommonController extends BaseComponentController {

    scrapStatusBySerial: Map<String, Boolean>;

    constructor(name: string,private ipMainService: IpMainService,public domain: IpMainDomain, tipSharedService) {

        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);

    
        this.vari = this.dataService.returnLanguage();
    
        this.userData = this.dataService.getUser().getUserData();
        this.domain.readOnly = this.userData.menuAccessMap.IPfrmIpRecord121.accessType !== 'E';
        if (this.domain.ipTypes.length == 0) {
            this.getIPTypeList();
        }
        super.activate();
    }


    
    createIPInspect(): void {
        this.domain.createIP = true;
        this.domain.recordEdited = true;
        this.domain.dispatchEvent("IP_RECORD_CREATE");
        this.navToFormViewTab();
    }

    canEditIP(): boolean {
        return (this.domain.readOnly || this.domain.recordEdited) ? false : true;
    }

    canDeleteIP(): boolean {
        if (this.domain.ipMaintenanceListGridData.length == 0) {
            return false;
        } else {
            return this.canEditIP();
        }
    }

    noSaveCancel(): boolean {
        return this.domain.recordEdited ? false : true;
    }

    cancelIPChanges(): void {
        this.domain.dispatchEvent("IP_RECORD_CANCEL");
    }

    navToFormViewTab(): void {
        this.tipSharedService.uiRouter.stateService.go("app.ipmain.ipmainident");
    }

    allowPrevIP() {
        return (this.domain.currentIpGridResults && this.domain.currentIpRecordIndex > 0 && !this.domain.recordEdited) ? true : false;
    }

    allowNextIP(): boolean {
        if (this.domain.currentIpGridResults && this.domain.currentIpRecordIndex < (this.domain.currentIpGridResults.length - 1)  && !this.domain.recordEdited) {
            return true;
        } else {
            return false;
        }
    }

    firstIP(): void {
        this.domain.currentIpRecordIndex = 0;
        this.doRecordChange();
    }

    prevIP(): void {
        this.domain.currentIpRecordIndex--;
        this.doRecordChange();
    }

    nextIP(): void {
        this.domain.currentIpRecordIndex++;
        this.doRecordChange();
    }

    lastIP(): void {
        this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.length - 1;
        this.doRecordChange();
    }

    doRecordChange(): void {
        if (this.domain.currentIpRecordIndex >= 0) {
            this.domain.ipSelectRow = this.domain.currentIpGridResults[this.domain.currentIpRecordIndex];
            this.getInspectionData();
        } else {
            this.domain.inspectDetails = { "ipRec": {} };
            this.domain.origDetails = { "ipRec": {} };
        }
        this.domain.dispatchEvent('IP_RECORD_CHANGED');
    }

    saveIPChanges(): void {
        this.domain.dispatchEvent("IP_RECORD_SAVE");
    }

    deleteIP(): void {
        this.tipSharedService.messageDialogBoxAngularService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteOrReactivateIP();
            }
        });
    }

    deleteOrReactivateIP(): void {
        let params: IpRecordDeleteRequestDTO = {
            "ipsn":         this.domain.inspectDetails.ipRec.ipsn,
            "businessUnit": this.domain.inspectDetails.ipRec.businessUnit
        };
        this.ipMainService.deleteIpRecord(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    updateOrAddInGrid(): void {
        let index = this.domain.ipMaintenanceListGridData.findIndex(item => item.ipsn == this.domain.inspectDetails.ipRec.ipsn);
        if (index != -1) {
            this.domain.ipMaintenanceListGridData[index] = this.domain.inspectDetails.ipRec;
        } else {
            this.domain.ipMaintenanceListGridData.push(this.domain.inspectDetails.ipRec);
        }

        index = this.domain.currentIpGridResults.findIndex(item => item.ipsn == this.domain.inspectDetails.ipRec.ipsn);
        if (index != -1) {
            this.domain.currentIpGridResults[index] = this.domain.inspectDetails.ipRec;
        } else {
            this.domain.currentIpGridResults.push(this.domain.inspectDetails.ipRec);
        }
        index = this.domain.currentIpGridResults.findIndex(item => item.ipsn == this.domain.inspectDetails.ipRec.ipsn);
        this.domain.currentIpRecordIndex = index;
        this.domain.ipSelectRow = this.domain.currentIpGridResults[index];
        this.domain.dispatchEvent('IP_RECORD_CHANGED');
    }

    removeFromGrid(): void {
        let index = this.domain.ipMaintenanceListGridData.findIndex(item => item.ipsn == this.domain.inspectDetails.ipRec.ipsn);
        if (index != -1) {
            this.domain.ipMaintenanceListGridData.splice(index, 1);
        }
        index = this.domain.currentIpGridResults.findIndex(item => item.ipsn == this.domain.inspectDetails.ipRec.ipsn);
        if (index != -1) {
            this.domain.currentIpGridResults.splice(index, 1);
            if (index == this.domain.currentIpGridResults.length) {
                index = this.domain.currentIpGridResults.length == 0 ? -1 : 0;
            }
        }
        this.domain.currentIpRecordIndex = index;
        this.doRecordChange();
    }

    getIPTypeList(): void {
        this.ipMainService.getIPTypeList().subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ipTypes = data.types;
            }
        });
    }

    getInspectionData(): void {
        if (this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk) {
            let params: IPInspectDetailRequestDTO = {
                "ipRecordPk": this.domain.ipSelectRow.ipRecordPk,
                "lockRecord": this.canEditIP()
            };
            this.ipMainService.getIpInspectionDetails(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.inspectDetails = data as IPInspectionResponseDTO;

                    this.domain.inspectDetails.ipRec.orderDate = frmtDateToDate(this.domain.inspectDetails.ipRec.orderDate);
                    this.domain.inspectDetails.ipRec.dueDate = frmtDateToDate(this.domain.inspectDetails.ipRec.dueDate);
                    this.domain.inspectDetails.ipRec.dateInsp = frmtDateToDate(this.domain.inspectDetails.ipRec.dateInsp);
                    this.domain.inspectDetails.ipRec.dateCompleted = frmtDateToDate(this.domain.inspectDetails.ipRec.dateCompleted);
                    this.domain.origDetails = lodash.cloneDeep(this.domain.inspectDetails);
                    this.domain.recordEdited = false;
                    this.domain.selectedWO = data.workOrder;
                    this.getSerialNumbers();
                    this.domain.dispatchEvent("IP_RECORD_CHANGED");
                }
            });
        }
    }

    getSerialNumbers(): void {
        this.domain.inspectDetails.assignedSerialNumbers = (this.domain.inspectDetails.serialList as SerialDTO[]).map(serial => {
            if (serial.mrpStatus == "0") {
                return serial;
            }
        });
        if (this.domain.inspectDetails.ipRec.workOrder) {
            let params: IPWorkOrderSerialListRequestDTO = {
                "workOrder":     this.domain.inspectDetails.ipRec.workOrder,
                "businessUnit":  this.userData.businessUnit,
                "partNumber":    this.domain.inspectDetails.ipRec.partNumber,
                "operationCode": this.domain.inspectDetails.ipRec.operationCode,
                "stepOrder":     this.domain.inspectDetails.ipRec.stepOrder,
                "stepOrderSub":  this.domain.inspectDetails.ipRec.stepOrderSub,
                "reinspect":     this.domain.inspectDetails.ipRec.reinspect
            };
            this.ipMainService.getWorkOrderSerialList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.scrapStatusBySerial = data.serialList;
                    this.domain.serialNumbers = Object.keys(data.serialList);
                }
            });
        }
    }

    reverseIP(): void {
        if (this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipRecordPk) {
            if (this.domain.inspectDetails.ipRec.inspStatus == "C") {
                this.tipSharedService.messageDialogBoxAngularService.show("DO_YOU_WANT_TO_REVERSE_IP_TO_A_STARTED_STATUS", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.statusChange("S");
                    }
                });
                return;
            } else if (this.domain.inspectDetails.ipRec.inspStatus == "S") {
                if (this.domain.inspectDetails.ipRec.qtyAccepted > 0 || this.domain.inspectDetails.ipRec.qtyScrap > 0 || this.domain.inspectDetails.ipRec.qtyMrb > 0) {
                    let warningMessage = this.vari[0].QUANTITY_OPEN_MUST_BE_EQUAL_TO_INSPECTION_QTY;
                    this.tipSharedService.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                } else if (this.domain.inspectDetails.ipRec.qtyAccepted == 0 && this.domain.inspectDetails.ipRec.qtyScrap == 0 && this.domain.inspectDetails.ipRec.qtyMrb == 0) {
                    let warningMessage = this.vari[0].REVERSE_TO_W_WARNING;
                    this.tipSharedService.messageDialogBoxAngularService.show("REVERSE_TO_W_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.statusChange("W");
                        }
                    });
                    return;
                }
            }
        }
    }

    statusChange(ipStatusChange: string): void {
        if (this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipRecordPk) {
            let params: IpReverseRequestDTO = {
                "ipRecordNewStatus": ipStatusChange,
                "ipsn":              this.domain.inspectDetails.ipRec.ipsn,
                "businessUnit":      this.domain.inspectDetails.ipRec.businessUnit
            };
            this.ipMainService.reverseInspectionRecord(params).subscribe(data =>{
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.tipSharedService.uiRouter.stateService.current.name.includes("shopfloorexecution.sfeipinspect")) {
                        this.tipSharedService.uiRouter.stateService.go( "app.shopfloorexecution.sfeipinspect.sfeipinspectident", {},  { "reload": 'app.shopfloorexecution.sfeipinspect.sfeipinspectident' } );
                    } else if (this.tipSharedService.uiRouter.stateService.current.name.includes("app.ipinspect")) {
                        this.domain.ipSelectRow.inspStatus = ipStatusChange;
                        this.domain.inspectDetails.ipRec.inspStatus = ipStatusChange;
                        this.tipSharedService.uiRouter.stateService.go( "app.ipinspect.ipinspectident", {},  { "reload": 'app.ipinspect.ipinspectident' } );
                    } else if (this.tipSharedService.uiRouter.stateService.current.name.includes("app.ipmain")) {
                        this.domain.ipSelectRow.inspStatus = ipStatusChange;
                        this.domain.inspectDetails.ipRec.inspStatus = ipStatusChange;
                        this.tipSharedService.uiRouter.stateService.go( "app.ipmain.ipmainident", {},  { "reload": 'app.ipmain.ipmainident' } );
                    }
                }
            });
        }
    }

}