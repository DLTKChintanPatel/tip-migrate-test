// LINT_TAG 65490C023054B3B6A0B245AD7D16ECD2AF4480A4742DFFC168D48AC36C902830
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import $log from 'hlog';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { frmtDateToDate } from '../../../utils/dateUtils';
import { showModal } from '../../../utils/htmlComponentUtils';
import { AssetTransactionCommonController } from './assetTransactionCommon.controller';
import { AssetTransactionDomain } from './assetTransaction.domain';
import { AssetTransactionService } from './assetTransaction.service';
import { TipNavigationEvent } from '../../tipBasicComponents/tip-nav-bar/tip-nav-bar.component';
import lodash from 'lodash';


@Component({
	selector: 'asset-transaction',
    templateUrl: './assetTransaction.html'
})
export class AssetTransactionComponent extends AssetTransactionCommonController implements OnInit, OnDestroy {
    domain: AssetTransactionDomain;
    angularDataService: AngularDataService;
    assetTransactionService: AssetTransactionService;
    uiRouter: UIRouter;

    constructor(assetTransactionService: AssetTransactionService, angularDataService: AngularDataService, assetTransactionDomain: AssetTransactionDomain, uiRouter: UIRouter, tipSharedService: TipSharedService){
        super("assetTransaction", angularDataService, uiRouter, assetTransactionDomain,  tipSharedService);
        
        this.domain = assetTransactionDomain;
           this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.assetTransactionService = assetTransactionService;
        this.vari = this.angularDataService.returnLanguage();
        this.uiRouter = uiRouter;

        if (!this.vari) {
            this.initLanguage();
        }

        if( this.userData.menuAccessMap.GTfrmViewToolGTTransactions233 && this.userData.menuAccessMap.GTfrmViewToolGTTransactions233.accessType == "E" ) {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        super.activate();

        let self = this;

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
        });

        // $scope.$on('tip:logout', () => {
        //     $log.info("OperationCodeController tip:logout");
        //     this.removeOrAddListeners(false);
        //     var doLogout = this.cleanup("tip:logout");
        //     if (angular.isUndefined(doLogout)) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         this.logout(true);
        //     } else {
        //         this.springlogout();
        //     }
        // });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    triggerSave() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    saveData(params) {
        if (params.gtTransRecordDTO.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', params.gtTransRecordDTO.workOrder);
        }
        if (params.gtTransRecordDTO.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', params.gtTransRecordDTO.workCenter);
        }
        if (params.gtTransRecordDTO.customerName) {
            this.angularDataService.addMRUEntry('customerNumberMRU', params.gtTransRecordDTO.customerName);
        }
        this.saveUpdateAssetTransaction(params)
            .subscribe(data => {
                $log.info('saveUpdateAssetTransaction: ', data);
                if (data) {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        //showModal('#warningMessAssetTransactionFormView');
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, data.gtTransRecord);
                        }
                        this.domain.originalGridData.push(data.gtTransRecord);
                        data.gtTransRecord.outDate = frmtDateToDate(data.gtTransRecord.outDate);
                        data.gtTransRecord.inDate = frmtDateToDate(data.gtTransRecord.inDate);
                        data.gtTransRecord.dueDate = frmtDateToDate(data.gtTransRecord.dueDate);
                        data.gtTransRecord.contractAuthDate = frmtDateToDate(data.gtTransRecord.contractAuthDate);
                        data.gtTransRecord.contractDate = frmtDateToDate(data.gtTransRecord.contractDate);
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.gtTransRecord;
                        this.domain.currentSelectedRecord = data.gtTransRecord;
                        // this.domain.gridStateInfo.pageData.get(this.domain.gridStateInfo.selectedHeaderRowPageIndex)[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
                        // this.domain.gridStateInfo.selectedHeaderRow.rowData = this.domain.currentSelectedRecord;
                        this.domain.updateSelectedHeaderRowData(data.gtTransRecord);
                        //this.domain.viewOnly = true;
                        this.domain.saveCancel();
                        this.domain.dispatchEvent('RECORD_CHANGED');
                    }
                }
            });
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.domain.dispatchEvent('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.dispatchEvent('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        showModal('#cmWarningDelete');
    }

    deleteSegment() {
        let params = {
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
            "category":     this.domain.currentSelectedRecord.category,
            "categoryDesc": this.domain.currentSelectedRecord.categoryDesc,
            "status":       "I"
        };

        this.deleteAssetTransaction(params)
            .then(data => {
                $log.info('deleteAssetTransaction: ', data);
                if (data) {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        showModal('#warningMessAssetTransactionFormView');
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1);
                        }
                        if (this.domain.currentGridResults.length > 0) {
                            this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                            if (this.domain.currentRecordIndex == 0) {
                                this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                            } else {
                                this.domain.currentRecordIndex--;
                                this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                            }
                            this.domain.saveCancel();
                            this.domain.dispatchEvent('DELETE_DATA');
                        } else {
                            this.domain.currentSelectedRecord = {};
                            this.domain.saveCancel();
                            this.navToQueryTab();
                        }
                    }
                }
            });
    }

    reactivateSegment() {
        let params = {
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
            "category":     this.domain.currentSelectedRecord.category,
            "categoryDesc": this.domain.currentSelectedRecord.categoryDesc,
            "status":       "A"
        };
        this.deleteAssetTransaction(params)
            .then(data => {
                $log.info('deleteAssetTransaction: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    showModal('#warningMessAssetTransaction');
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.currentGridResults.length > 0) {
                        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.domain.dispatchEvent('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = {};
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            });
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowPrev() {
        return this.domain.saveDataDisable;
    }

    allowNext() {
        return this.domain.saveDataDisable;
    }

    isDeleteDisabled() {
        return this.domain.recordEdited || this.domain.viewOnly || this.domain.currentSelectedRecord == null || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    isSaveCancelDisabled() {
        return !this.domain.recordEdited || this.domain.viewOnly || (this.domain.newRecord == false && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }

    isReactivateDisabled() {
        return this.domain.viewOnly || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    saveUpdateAssetTransaction(params) {
        return this.angularDataService.saveUpdateAssetTransaction(params).pipe(map(response => response.body ));
    }

    deleteAssetTransaction(params) {
            let d = $.Deferred();
            d.resolve([]);
            return d.promise();
        
       // return this.angularDataService.deleteAssetTransaction(params).then(result => result.data);
    }

    disabledSaveCancelButton() {
        return !this.domain.recordEdited || this.domain.viewOnly || (this.domain.newRecord == false && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }
    
    isNavigationButtonHidden(): boolean {
        return this.tipSharedService.stateInfoService.getCurrentState() == "app.assettransaction.assettransactiongridview";
    }

    setDataOnNavigation(data: TipNavigationEvent): void {
        const assetTransactionrecord = this.domain.getListGridHeaderPageResults()[data.index];
        this.setRecord(assetTransactionrecord);
    }
}


