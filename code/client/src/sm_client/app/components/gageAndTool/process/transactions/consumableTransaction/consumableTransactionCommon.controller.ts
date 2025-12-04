import BaseComponentController from "../../../../baseComponent.controller";
import { TipSharedService } from "../../../../../sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import DataSource from 'devextreme/data/data_source';
import { ConsumableTransactionDomain } from "./consumableTransaction.domain";
import { ConsumableTransactionService } from "./consumableTransaction.service";
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";

export class ConsumableTransactionCommonController extends BaseComponentController {

    sortOptions: any;
    filter: any;

    constructor(public name: string, public domain: ConsumableTransactionDomain, public tipSharedService: TipSharedService,
		public consumableTransactionService: ConsumableTransactionService, router: Router) {
			super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
	}

    getCurrentLoggedInUserData() {
        if (this.objectIsEmpty(this.domain.currentUserData)) {
            let params: FindFormLoginIdRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.consumableTransactionService.getLoginIdList(params).subscribe(data => {
                if (data  && data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.currentUserData = data.loginIdList[0];
                    this.domain.header = {
                        ...this.domain.currentUserData
                    };
                    this.domain.requestingEmployee = {...this.domain.currentUserData};
                }
            });
        }
    }

    createMapSource() {
        this.domain.mapSource = new DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        
        this.domain.gridDataResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    setRecord(row) {
        this.domain.currentSelectedRecord = {...row};
        this.domain.originalGridRecord = {...row};
    }

    updateGridRow(gridComponent: GridComponent) {
        if (gridComponent) {
            let dataGrid = gridComponent.getGridInstance();
            dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        }
    }

    clearGridSelection(gridComponent: GridComponent) {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        if (gridComponent) {
            let dataGrid = gridComponent.getGridInstance();
            if (dataGrid) {
                let selectedKeys = dataGrid.getSelectedRowKeys();
                dataGrid.deselectRows(selectedKeys);
            }
        }
    }

    validateEmployee(skipLoginIdValidation) {
        if (skipLoginIdValidation) {
            return Promise.resolve();
        } else if (this.domain.gtSetup.employeeValidateTrans == 'T') {
            if (this.objectIsEmpty(this.domain.requestingEmployee)) {
                this.showWarningMessage("ENTER_VALID_LOGINID").then(() => {
                    this.invalidHeader();
                });
                return Promise.reject();
            } else {
                return Promise.resolve();
            }
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.OFF) {
            this.domain.invalidHeader = false;
            return Promise.resolve();
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.NULL_ALLOW && isNullOrEmpty(this.domain.header.loginId)) {
            this.domain.invalidHeader = false;
            return Promise.resolve();
        } else if (this.objectIsEmpty(this.domain.requestingEmployee)) {
            if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.VALIDATION) {
                this.showWarningMessage('ENTER_VALID_LOGINID').then(() => {
                    this.invalidHeader();
                });
                return Promise.reject();
            } else {
                return this.tipSharedService.messageDialogBoxService.show('THE_REQUESTING_EMPLOYEE_IS_NOT_A_VALID_LOGIN_ID_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.domain.invalidHeader = false;
                        return Promise.resolve();
                    } else {
                        this.invalidHeader();
                        return Promise.reject();
                    }
                });
            }
        } else {
            return Promise.resolve();
        }
    }

    invalidHeader() {
        this.domain.invalidHeader = true;
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        setTimeout(() => { 
            this.doFocus('requestingEmployee');
        }, 0);
    }

    showWarningMessage(message) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    cancelTransaction() {
        this.domain.info = {};
        this.domain.originalGridData = [];
        this.domain.currentSelectedRecord = {};
        this.domain.info.dateTaken = this.domain.transactionDate;
        this.createMapSource();
        setTimeout(() => { 
            this.doFocus('requestingEmployee');
        }, 0);
    }
    
    allowPrev() {
        return this.domain.gridDataResults &&
               this.domain.gridDataResults.length > 1 &&
               this.domain.currentRecordIndex > 0 &&
               !this.domain.recordEdited;
    }

    firstRecord(gridComponent: GridComponent) {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        this.updateGridRow(gridComponent);
    }

    allowNext() {
        return this.domain.gridDataResults &&
               this.domain.gridDataResults.length > 1 &&
               this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1 &&
               !this.domain.recordEdited;
    }

    prevRecord(gridComponent: GridComponent) {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        this.updateGridRow(gridComponent);
    }

    nextRecord(gridComponent: GridComponent) {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        this.updateGridRow(gridComponent);
    }

    lastRecord(gridComponent: GridComponent) {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        this.updateGridRow(gridComponent);
    }

    canDeleteTransaction(gridComponent: GridComponent) {
        let dataGrid = gridComponent ? gridComponent.getGridInstance() : null;
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        return selectedRows.length > 0 && !this.domain.recordEdited;
    }

    deleteTransaction(gridComponent: GridComponent) {
        let dataGrid = gridComponent ? gridComponent.getGridInstance() : null;
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        selectedRows.forEach(row => {
            let index = this.getIndexFromList(this.domain.originalGridData, row);
            if (index != -1) {
                this.domain.originalGridData.splice(index, 1);
            }
            index = this.getIndexFromList(this.domain.gridDataResults, row);
            if (index != -1) {
                this.domain.gridDataResults.splice(index, 1);
            }
        });
        if (this.domain.gridDataResults.length) {
            this.setRecord(this.domain.gridDataResults[0]);
            this.domain.currentRecordIndex = 0;
        } else {
            this.setRecord(null);
            this.domain.currentRecordIndex = -1;
        }
    }

    saveChanges(gridComponent: GridComponent) {
        if (isNullOrEmpty(this.domain.currentSelectedRecord.transQty)) {
            this.showWarningMessage("PLEASE_ENTER_POS_QTY").then(() => {
                this.doFocus('transQty');
            });
        } else if (this.domain.currentSelectedRecord.transQty > this.domain.currentSelectedRecord.qtyOnHand && this.name == 'outTransaction') {
            this.showWarningMessage("NO_QTY_AVAIL").then(() => {
                this.doFocus('transQty');
            });
        } else {
            this.domain.recordEdited = false;
            let index = this.getIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord);
            if (index != -1) {
                this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
            }
            index = this.getIndexFromList(this.domain.gridDataResults, this.domain.currentSelectedRecord);
            if (index != -1) {
                this.domain.gridDataResults[index] = this.domain.currentSelectedRecord;
            }
            this.setRecord(this.domain.currentSelectedRecord);
            this.updateGridRow(gridComponent);
        }
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        this.domain.currentSelectedRecord = {...this.domain.originalGridRecord};
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    disableTransQty(gridComponent: GridComponent) {
        let dataGrid = gridComponent ? gridComponent.getGridInstance() : null;
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        return !this.getEditAccess() || selectedRows.length != 1;
    }

    allowCheck(gridComponent: GridComponent) {
        let dataGrid = gridComponent ? gridComponent.getGridInstance() : null;
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        return !this.domain.recordEdited && selectedRows.length > 0;
    }

    getEditAccess() {
        return this.userData.menuAccessMap.GTfrmConsumableTransaction1156.accessType === 'E' && this.userData.businessUnitObj.buIsMasterBu === 'F';
    }

    getIndexFromList(list, record) {
        return list.findIndex(x => {
            return record.itemNumber == x.itemNumber && record.businessUnit == x.businessUnit;
        });
    }
}