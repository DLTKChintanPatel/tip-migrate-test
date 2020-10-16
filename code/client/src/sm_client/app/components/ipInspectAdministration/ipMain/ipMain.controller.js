// LINT_TAG 16117CC8E39D083B0F3B004D3BEB8B36F99B93E8FDF632D2ED3B761CC68F4503
'use strict';

import $log from 'hlog';
import ComponentController from '../../components.controller';

class IpMainController extends ComponentController {
    constructor(name, dataService, ipMainDomain, ipMainService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.timeout = $timeout;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.domain = ipMainDomain;
        this.ipMaintenanceService = ipMainService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.readOnly = this.userData.menuAccessMap.IPfrmIpRecord121.accessType !== 'E';
        if (this.domain.ipTypes.length == 0) {
            this.getIPTypeList();
        }
        super.activate();
    }

    createIPInspect() {
        this.domain.createIP = true;
        this.domain.recordEdited = true;
        this.scope.$broadcast("IP_RECORD_CREATE");
        this.navToFormViewTab();
    }

    canEditIP() {
        return (this.domain.readOnly || this.domain.recordEdited) ? false : true;
    }

    canDeleteIP() {
        if (this.domain.ipMaintenanceListGridData.length == 0) {
            return false;
        } else {
            return this.canEditIP();
        }
    }

    noSaveCancel() {
        return this.domain.recordEdited ? false : true;
    }

    cancelIPChanges() {
        this.scope.$broadcast("IP_RECORD_CANCEL");
    }

    navToFormViewTab() {
        this.$state.go("app.ipmain.ipmainident");
    }

    allowPrevIP() {
        return (this.domain.currentIpGridResults && this.domain.currentIpRecordIndex > 0 && !this.domain.recordEdited) ? true : false;
    }

    allowNextIP() {
        if (this.domain.currentIpGridResults && this.domain.currentIpRecordIndex < (this.domain.currentIpGridResults.length - 1)  && !this.domain.recordEdited) {
            return true;
        } else {
            return false;
        }
    }

    firstIP() {
        this.domain.currentIpRecordIndex = 0;
        this.doRecordChange();
    }

    prevIP() {
        this.domain.currentIpRecordIndex--;
        this.doRecordChange();
    }

    nextIP() {
        this.domain.currentIpRecordIndex++;
        this.doRecordChange();
    }

    lastIP() {
        this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.length - 1;
        this.doRecordChange();
    }

    doRecordChange() {
        if (this.domain.currentIpRecordIndex >= 0) {
            this.domain.ipSelectRow = this.domain.currentIpGridResults[this.domain.currentIpRecordIndex];
            this.getInspectionData();
        } else {
            this.domain.inspectDetails = { "ipRec": {} };
            this.domain.origDetails = { "ipRec": {} };
        }
        this.scope.$broadcast('IP_RECORD_CHANGED');
    }

    saveIPChanges() {
        this.scope.$broadcast("IP_RECORD_SAVE");
    }

    deleteIP() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteOrReactivateIP();
            }
        });
    }

    deleteOrReactivateIP() {
        let params = {
            "ipsn":         this.domain.inspectDetails.ipRec.ipsn,
            "businessUnit": this.domain.inspectDetails.ipRec.businessUnit
        };
        this.dataService.deleteIpRecord(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    updateOrAddInGrid() {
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
        this.scope.$broadcast('IP_RECORD_CHANGED');
    }

    removeFromGrid() {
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

    getIPTypeList() {
        this.dataService.getIPTypeList().then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ipTypes = data.data.types;
            }
        });
    }

    getInspectionData() {
        if (this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk) {
            let params = {
                "ipRecordPk": this.domain.ipSelectRow.ipRecordPk,
                "lockRecord": this.canEditIP()
            };
            this.dataService.getIpInspectionDetails(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.inspectDetails = data.data;

                    this.domain.inspectDetails.ipRec.orderDate = this.frmtDateToDate(this.domain.inspectDetails.ipRec.orderDate);
                    this.domain.inspectDetails.ipRec.dueDate = this.frmtDateToDate(this.domain.inspectDetails.ipRec.dueDate);
                    this.domain.inspectDetails.ipRec.dateInsp = this.frmtDateToDate(this.domain.inspectDetails.ipRec.dateInsp);
                    this.domain.inspectDetails.ipRec.dateCompleted = this.frmtDateToDate(this.domain.inspectDetails.ipRec.dateCompleted);

                    angular.copy(this.domain.inspectDetails, this.domain.origDetails);
                    this.domain.recordEdited = false;
                    this.domain.selectedWO = data.data.workOrder;
                    this.getSerialNumbers();
                    this.scope.$broadcast("IP_RECORD_CHANGED");
                }
            });
        }
    }

    getSerialNumbers() {
        this.domain.inspectDetails.assignedSerialNumbers = this.domain.inspectDetails.serialList.map(serial => {
            if (serial.mrpStatus == "0") {
                return serial;
            }
        });
        if (this.domain.inspectDetails.ipRec.workOrder) {
            let params = {
                "workOrder":     this.domain.inspectDetails.ipRec.workOrder,
                "businessUnit":  this.userData.businessUnit,
                "partNumber":    this.domain.inspectDetails.ipRec.partNumber,
                "operationCode": this.domain.inspectDetails.ipRec.operationCode,
                "stepOrder":     this.domain.inspectDetails.ipRec.stepOrder,
                "stepOrderSub":  this.domain.inspectDetails.ipRec.stepOrderSub,
                "reinspect":     this.domain.inspectDetails.ipRec.reinspect
            };
            this.dataService.getWorkOrderSerialList(params).then(data => {
                if (data.data.message) {
                    let warningMessage = this.getVariMessage(data.data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.scrapStatusBySerial = data.data.serialList;
                    this.domain.serialNumbers = Object.keys(data.data.serialList);
                }
            });
        }
    }

    reverseIP() {
        if (this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipRecordPk) {
            if (this.domain.inspectDetails.ipRec.inspStatus == "C") {
                this.messageDialogBoxService.show("DO_YOU_WANT_TO_REVERSE_IP_TO_A_STARTED_STATUS", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.statusChange("S");
                    }
                });
                return;
            } else if (this.domain.inspectDetails.ipRec.inspStatus == "S") {
                if (this.domain.inspectDetails.ipRec.qtyAccepted > 0 || this.domain.inspectDetails.ipRec.qtyScrap > 0 || this.domain.inspectDetails.ipRec.qtyMrb > 0) {
                    this.domain.ipInspectMessage = this.vari[0].QUANTITY_OPEN_MUST_BE_EQUAL_TO_INSPECTION_QTY;
                    angular.element( '#ipInspectParentWarn' ).modal( 'show' );
                    return;
                } else if (this.domain.inspectDetails.ipRec.qtyAccepted == 0 && this.domain.inspectDetails.ipRec.qtyScrap == 0 && this.domain.inspectDetails.ipRec.qtyMrb == 0) {
                    this.domain.ipInspectYesNoMessage = this.vari[0].REVERSE_TO_W_WARNING;
                    this.messageDialogBoxService.show("REVERSE_TO_W_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.statusChange("W");
                        }
                    });
                    return;
                }
            }
        }
    }

    statusChange(ipStatusChange) {
        if (this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipRecordPk) {
            let params = {
                "ipRecordNewStatus": ipStatusChange,
                "ipsn":              this.domain.inspectDetails.ipRec.ipsn,
                "businessUnit":      this.domain.inspectDetails.ipRec.businessUnit
            };
            this.dataService.reverseInspectionRecord(params).then(data =>{
                if (data.data.message) {
                    this.domain.ipInspectMessage = data.data.message;
                    angular.element( '#ipInspectParentWarn' ).modal( 'show' );
                } else {
                    if (this.$state.current.name.includes("shopfloorexecution.sfeipinspect")) {
                        this.$state.go( "app.shopfloorexecution.sfeipinspect.sfeipinspectident", {},  { "reload": 'app.shopfloorexecution.sfeipinspect.sfeipinspectident' } );
                    } else if (this.$state.current.name.includes("app.ipinspect")) {
                        this.domain.ipSelectRow.inspStatus = ipStatusChange;
                        this.domain.inspectDetails.ipRec.inspStatus = ipStatusChange;
                        this.$state.go( "app.ipinspect.ipinspectident", {},  { "reload": 'app.ipinspect.ipinspectident' } );
                    } else if (this.$state.current.name.includes("app.ipmain")) {
                        this.domain.ipSelectRow.inspStatus = ipStatusChange;
                        this.domain.inspectDetails.ipRec.inspStatus = ipStatusChange;
                        this.$state.go( "app.ipmain.ipmainident", {},  { "reload": 'app.ipmain.ipmainident' } );
                    }
                }
            });
        }
    }

    getIpInspectMessage () {
        return this.domain.ipInspectMessage;
    }
}

export default IpMainController;
