'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import {UIRouter} from '@uirouter/angular';
import {ItemMasterDomain} from './itemMaster.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import {ItemMasterCommonController} from "./itemMasterCommon.controller";
import { ItemMasterService } from './itemMaster.service';
import {CustomerMasterInactivateCustomerRequestDTO} from "../../../common/dataservice/dto/customerMasterInactivateCustomerRequestDTO.model";

@Component({
    selector: 'item-master',
    templateUrl: './itemMaster.html'
})
export class ItemMaster extends ItemMasterCommonController implements OnInit, OnDestroy{
    customerMasterService: ItemMasterService;
    domain: ItemMasterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(customerMasterService: ItemMasterService, customerMasterDomain: ItemMasterDomain,
                tipSharedService: TipSharedService) {
        super("CustomerMaster", customerMasterDomain, tipSharedService);

        this.domain = customerMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.customerMasterService = customerMasterService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    //
    // reactivateSelectedRecord(): void {
    //     let warningMessage: string = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
    //     warningMessage = warningMessage.replace("%1%", this.vari[0].CUSTOMER_MASTER);
    //     this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
    //         .then(response => {
    //             if (response == MESSAGE_DIALOG_BOX.YES) {
    //                 this.deleteOrReactivateSelectedRecord(true);
    //             }
    //         });
    // }
    //
    // deleteSelectedRecord() : void {
    //     this.deleteOrReactivateSelectedRecord(false);
    // }
    //
    //
    // deleteOrReactivateSelectedRecord(isReactivating: boolean): void {
    //     let params : CustomerMasterInactivateCustomerRequestDTO = {
    //         "gcustomerPk":    this.domain.currentSelectedRecord.gcustomerPk,
    //         "customerNumber": this.domain.currentSelectedRecord.customerNumber,
    //         "businessUnit":   this.userData.businessUnit,
    //         "RStatus":        isReactivating ? "A" : "I"
    //     };
    //     this.customerMasterService.inactivateOrActiveCustomer(params).
    //         subscribe(data => {
    //         if (data.message) {
    //             this.showWarningMessage(data.message);
    //         } else {
    //             this.headerButtonRowComponent.removeFromGrid();
    //             this.headerButtonRowComponent.navToTab("listTab");
    //
    //         }
    //     });
    //
    // }
    //
    // // Navigation
    // prevRecord () {
    //     $log.info( 'prevRecord' );
    //     this.domain.currentItemMasterRecordIndex--;
    //     this.setRecord( this.domain.itemMasterList[this.domain.currentItemMasterRecordIndex], this.Scope );
    // }
    //
    // nextRecord () {
    //     $log.info( 'nextRecord' );
    //     this.domain.currentItemMasterRecordIndex++;
    //     this.setRecord( this.domain.itemMasterList[this.domain.currentItemMasterRecordIndex], this.Scope );
    // }
    //
    // firstRecord () {
    //     $log.info( 'firstRecord' );
    //     this.domain.currentItemMasterRecordIndex = 0;
    //     this.setRecord( this.domain.itemMasterList[this.domain.currentItemMasterRecordIndex], this.Scope );
    // }
    //
    // lastRecord () {
    //     $log.info( 'lastRecord' );
    //     this.domain.currentItemMasterRecordIndex = this.domain.itemMasterList.length - 1;
    //     this.setRecord( this.domain.itemMasterList[this.domain.currentItemMasterRecordIndex], this.Scope );
    // }
    //
    // allowPrev() {
    //     return this.domain.itemMasterList && this.domain.saveDataDisable && this.domain.currentItemMasterRecordIndex > 0;
    // }
    //
    // allowNext() {
    //     return this.domain.itemMasterList && this.domain.saveDataDisable && this.domain.currentItemMasterRecordIndex < this.domain.itemMasterList.length - 1;
    // }
    //
    // setRecord ( record ) {
    //     this.domain.modifiedItemMasterRecord = null;
    //     this.domain.selectedListRow = record;
    //     //Object.assign(this.domain.selectedListRow, record.gItemMasterExt);
    //     this.domain.recordCreationInProcess = false;
    //     this.domain.deleteDisable = this.domain.accessType != "E" ? true : false;
    //     this.domain.createNewDisable = this.domain.accessType != "E" ? true : false;
    //     this.domain.headerDisable = this.domain.accessType != "E" ? true : false;
    //     this.updateHeaderInfo( record );
    //     this.itemMasterScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    // }
    //
    // checkSaveDataFlag () {
    //     return this.domain.saveDataDisable;
    // }
    //
    // createNewRecord () {
    //     this.domain.recordCreationInProcess = true;
    //     this.$state.go( 'app.itemmaster.itemmasterpartnumber', {}, { "reload": 'app.itemmaster.itemmasterpartnumber' } );
    // }
    //
    // cancelEdit () {
    //     cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
    //         this.domain.modifiedItemMasterRecord = null;
    //         this.domain.saveDataDisable = true;
    //         this.domain.createNewDisable = false;
    //         this.domain.deleteDisable = false;
    //         this.domain.recordCreationInProcess = false;
    //         this.domain.headerDisable = false;
    //         this.domain.isTraceByRecordChanged = false;
    //         this.itemMasterScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    //     });
    // }
    //
    // activateRecord(confirmed) {
    //     if (confirmed) {
    //         this.deleteData(true);
    //     } else {
    //         let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
    //         warningMessage = warningMessage.replace("%1%", this.vari[0].PART_NUMBER);
    //         this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
    //             .then(response => {
    //                 if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
    //                     this.activateRecord(true);
    //                 }
    //             });
    //     }
    // }
    //
    // deleteRecord() {
    //     this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
    //     angular.element( "#itemMasterYesNoParentWarningModal" ).modal( "show" );
    //     this.softWarningMessageClickYes = this.deleteData;
    // }
    //
    // deleteData (isActivate) {
    //     if ( this.domain.selectedListRow && this.domain.selectedListRow.gitemMasterPk > 0 ) {
    //         this.domain.selectedListRow.dateModified = this.dateToFrmtDate(this.domain.selectedListRow.dateModified);
    //         let params = {
    //             "gItemMaster":  this.domain.selectedListRow,
    //             "businessUnit": this.domain.selectedListRow.businessUnit,
    //             "isCreating":   false,
    //             "isUpdating":   false,
    //             "isActivate":   isActivate ? isActivate : false
    //         };
    //         params.gItemMaster.dateModified = this.dateToFrmtDate(params.gItemMaster.dateModified);
    //         this.dataService.activateDeactivateItemMasterRecord( params ).then( data =>{
    //             if ( data.data.message ) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element( "#itemMasterParentWarningModal" ).modal( "show" );
    //             } else {
    //                 // if ( this.domain.itemMasterGridData && this.domain.itemMasterGridData.length > 0 ) {
    //                 //     let rowIndex = this.domain.itemMasterGridData.indexOf( this.domain.selectedListRow );
    //                 //     if ( rowIndex > -1 ) {
    //                 //         this.domain.itemMasterGridData.splice( rowIndex, 1 );
    //                 //     }
    //                 // }
    //                 this.removeFromGrid();
    //             }
    //         } );
    //     }
    // }
    //
    // removeFromGrid() {
    //     let index = this.domain.itemMasterGridData.findIndex(record => record.gitemMasterPk == this.domain.selectedListRow.gitemMasterPk);
    //     if (index != -1) {
    //         this.domain.itemMasterGridData.splice(index, 1);
    //     }
    //     if (this.domain.itemMasterList.length > 0) {
    //         this.domain.itemMasterList.splice(this.domain.currentItemMasterRecordIndex, 1);
    //         if (this.domain.currentItemMasterRecordIndex > 0) {
    //             this.domain.currentItemMasterRecordIndex--;
    //         }
    //         this.domain.selectedListRow = this.domain.itemMasterList[this.domain.currentItemMasterRecordIndex];
    //     }
    //     if (this.domain.itemMasterGridData.length == 0) {
    //         this.domain.selectedListRow = null;
    //         this.domain.currentItemMasterRecordIndex = -1;
    //     }
    //     this.domain.modifiedItemMasterRecord = null;
    //     this.updateHeaderInfo();
    //     this.$state.go( 'app.itemmaster.itemmasterlist', {}, { "reload": 'app.itemmaster.itemmasterlist' } );
    // }
    //
    // saveRecord () {
    //     if (this.domain.headerData.manufacturingPlanRequired == 'T' && !this.domain.headerData.planningApprovalType) {
    //         this.warningMessage = this.vari[0].PLEASE_SELECT_A_PLANNING_APPROVAL_TYPE_TO_BE_USED_AS_THE_DEFAULT_FOR_THE_MANUFACTURING_PLAN;
    //         angular.element("#itemMasterParentWarningModal").modal( "show" );
    //         this.preventWarningMessageClickOk = this.setFocusOnPlanningApprovalType;
    //     } else {
    //         this.itemMasterScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
    //         this.saveDataToDb();
    //     }
    // }
    //
    // setFocusOnPlanningApprovalType() {
    //     this.cancelEdit();
    //     setTimeout(() => {
    //         $("#im-planning-approval-type").focus();
    //     }, 300);
    // }
    //
    // saveDataToDb () {
    //     $log.info( "saveDataToDb" );
    //     if (!this.validatePnScreenFields(this.domain.modifiedItemMasterRecord) && !this.validateSnScreenFields(this.domain.modifiedItemMasterRecord) && this.intervalControlValidation()) {
    //         saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
    //             this.domain.modifiedItemMasterRecord.manufacturingPlanRequired = this.domain.headerData.manufacturingPlanRequired === 'T' ? 'T' : 'F';
    //             this.domain.modifiedItemMasterRecord.planningApprovalType = this.domain.headerData.planningApprovalType;
    //             this.domain.modifiedItemMasterRecord.traceByInventoryItemNumber = this.domain.modifiedItemMasterRecord.traceByInventoryItemNumber == 'T' ? 'T' : 'F';
    //             let gItemMaster = angular.copy(this.domain.modifiedItemMasterRecord);
    //             gItemMaster.dateModified = this.dateToFrmtDate(gItemMaster.dateModified);
    //             let params = {
    //                 "gItemMaster": gItemMaster,
    //                 "isCreating":  ( gItemMaster.gitemMasterPk != 0 && gItemMaster.gitemMasterPk > 0 ) ? false : true,
    //                 "isUpdating":  gItemMaster.gitemMasterPk > 0 ? true : false,
    //                 "isActivate":  false,
    //             };
    //             this.dataService.createOrUpdateItemMaster( params ).then( data =>{
    //                 $log.info( "createOrUpdateItemMaster result: ", data );
    //                 if ( data.data.message ) {
    //                     if ( data.data.message == "ITEM_MASTER_RECORD_NOT_FOUND" ) {
    //                         this.warningMessage = this.vari[0][data.data.message];
    //                         angular.element( "#itemMasterParentWarningModal" ).modal( "show" );
    //                     } else if ( data.data.message == "BUSINESS_UNIT_BLANK" ) {
    //                         this.warningMessage = this.vari[0][data.data.message];
    //                         angular.element( "#itemMasterParentWarningModal" ).modal( "show" );
    //                     } else if ( data.data.message.includes("SN_MATCH_PATTERN") ) {
    //                         this.messageDialogBoxService.show(this.vari[0][data.data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //                             this.itemMasterScope.$broadcast( 'ERROR_ON_SAVE', data.data.message );
    //                         });
    //                     }  else if ( data.data.message.includes("ENTER_START_SN") ) {
    //                         this.messageDialogBoxService.show(this.vari[0][data.data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //                             this.itemMasterScope.$broadcast( 'ERROR_ON_SAVE', data.data.message );
    //                         });
    //                     } else if ( data.data.message.includes("ENTER_SN_FORMAT") ) {
    //                         this.messageDialogBoxService.show(this.vari[0][data.data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //                             this.itemMasterScope.$broadcast( 'ERROR_ON_SAVE', data.data.message );
    //                         });
    //                     } else if ( data.data.message.includes("ENTER_VALID_WO_DASH_NUMBER") ) {
    //                         this.messageDialogBoxService.show(this.vari[0][data.data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //                             this.itemMasterScope.$broadcast( 'ERROR_ON_SAVE', data.data.message );
    //                             setTimeout( function () {
    //                                 angular.element("#dashNumSuff").trigger('focus');
    //                             }, 0);
    //                         });
    //                     } else if (data.data.message.includes("A_DUPLICATE_PART_NUMBER_RECORD_ALREADY_EXISTS")) {
    //                         let key = data.data.message.substr(0, 45);
    //                         let variable = data.data.message.substr(-1);
    //                         let message = this.vari[0][key];
    //                         if (variable == 'A') {
    //                             message = message.replace('%1%', 'Active');
    //                         } else if (variable == 'I') {
    //                             message = message.replace("%1%", "Inactive");
    //                         }
    //                         this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    //                     } else {
    //                         this.warningMessage = data.data.message;
    //                         angular.element( "#itemMasterParentWarningModal" ).modal( "show" );
    //                         // this.saveFunc = this.saveDataToDb;
    //                         // this.handleValidationErrors( data.data.message );
    //                     }
    //                 } else {
    //                     // this.domain.modifiedItemMasterRecord = null;
    //                     data.data.gItemMaster.dateModified = data.data.gItemMaster.dateModified ? this.frmtDateToDate(data.data.gItemMaster.dateModified) : null;
    //                     if ( params.isUpdating ) {
    //                         let index = this.domain.itemMasterGridData.findIndex(record => record.gitemMasterPk == this.domain.selectedListRow.gitemMasterPk);
    //                         if (index != -1) {
    //                             this.domain.itemMasterGridData.splice(index, 1, data.data.gItemMaster);
    //                         }
    //                         this.domain.itemMasterList[this.domain.currentItemMasterRecordIndex] = data.data.gItemMaster;
    //                         if (this.traceByRecordChanged() && this.domain.snSetupObj && this.domain.snSetupObj.updateBomFromItemMaster == "T") {
    //                             this.domain.isTraceByRecordChanged = false;
    //                             this.showUpdTcBomModal();
    //                         } else {
    //                             this.domain.isTraceByRecordChanged = false;
    //                         }
    //                     } else {
    //                         this.domain.itemMasterGridData.push(data.data.gItemMaster);
    //                         this.domain.itemMasterList.push(data.data.gItemMaster);
    //                         this.domain.currentItemMasterRecordIndex = this.domain.itemMasterList.length - 1;
    //                         // this.domain.criteriaGridData.push( data.data.critRecord );
    //                         // this.domain.headerDisable = false
    //                     }
    //                     // if ( params.isUpdating ) {
    //                     //     this.domain.criteriaGridData[this.domain.currentCritRecordIndex] = data.data.critRecord;
    //                     // } else {
    //                     //     this.domain.criteriaGridData.push( data.data.critRecord );
    //                     //     this.domain.currentCritRecordIndex = this.domain.criteriaGridData.length - 1;
    //                     //     this.domain.criteriaGridData.push(data.data.critRecord);
    //                     // }
    //                     // data.data.gItemMaster.gItemMasterExt = data.data.gItemMasterExt;
    //                     this.itemMasterScope.$broadcast('SAVE_INTERVAL_CONTROL', data.data.gItemMaster);
    //                     this.itemMasterScope.$broadcast('SAVE_RELATED_SEGMENTS', data.data.gItemMaster);
    //                     this.itemMasterScope.$broadcast( 'SAVE_CUSTOM_ELEMENT_DATA', data.data.gItemMaster );
    //                     this.setRecord( data.data.gItemMaster, this.Scope );
    //                 }
    //                 this.itemMasterScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
    //             });
    //         });
    //     }
    // }
    //
    // getSnSetUp() {
    //     this.itemMasterService.getSnSetup().then(data => {
    //         if (data.message) {
    //             this.showWarningMessage(data.message);
    //         } else {
    //             this.domain.snSetupObj = data.snSetup;
    //         }
    //     });
    // }
    //
    // traceByRecordChanged() {
    //     return this.domain.isTraceByRecordChanged && (
    //         this.domain.modifiedItemMasterRecord.traceBySerialNumber != this.domain.selectedListRow.traceBySerialNumber
    //         || this.domain.modifiedItemMasterRecord.traceByLotCode != this.domain.selectedListRow.traceByLotCode
    //         || this.domain.modifiedItemMasterRecord.traceByDateCode != this.domain.selectedListRow.traceByDateCode
    //         || this.domain.modifiedItemMasterRecord.traceByReceiverNumber != this.domain.selectedListRow.traceByReceiverNumber
    //         || this.domain.modifiedItemMasterRecord.traceByHeatCode != this.domain.selectedListRow.traceByHeatCode
    //         || this.domain.modifiedItemMasterRecord.traceByTraceCode != this.domain.selectedListRow.traceByTraceCode
    //         || this.domain.modifiedItemMasterRecord.traceByUid != this.domain.selectedListRow.traceByUid
    //         || this.domain.modifiedItemMasterRecord.traceByWorkOrder != this.domain.selectedListRow.traceByWorkOrder
    //         || this.domain.modifiedItemMasterRecord.traceByShelfLife != this.domain.selectedListRow.traceByShelfLife
    //         || this.domain.modifiedItemMasterRecord.traceByInventoryItemNumber != this.domain.selectedListRow.traceByInventoryItemNumber
    //     );
    // }
    //
    // showWarningMessage(messageKey) {
    //     this.warningMessage = this.getVariMessage(messageKey);
    //     this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    // }
    //
    // showUpdTcBomModal() {
    //     this.domain.clearUpdateTcBomModalProperties();
    //     this.getAssociatedTcBomList();
    // }
    //
    // getAssociatedTcBomList() {
    //     const params = {
    //         "partNumber":   this.domain.selectedListRow.partNumber,
    //         "businessUnit": this.userData.businessUnit
    //     };
    //
    //     return this.itemMasterService.getLowerLevelListByPartNumber(params).then(data => {
    //         if (data.data.message) {
    //             this.showWarningMessage(data.data.message);
    //         } else {
    //             if (data.data.snLowerLevelList && data.data.snLowerLevelList.length > 0) {
    //                 this.domain.updateTcBomLowerList = data.data.snLowerLevelList;
    //             } else {
    //                 this.domain.updateTcBomLowerList = [];
    //             }
    //             this.domain.mapSource = new DevExpress.data.DataSource({
    //                 "store":    this.domain.updateTcBomLowerList,
    //                 "paginate": false
    //             });
    //             if (this.domain.updateTcBomLowerList.length > 0) {
    //                 angular.element('#updTcBomModal').modal('show');
    //             }
    //         }
    //     });
    // }
    //
    // updateSelectedTcBomRecords() {
    //     if (this.domain.currentSelectedUpdateTcBomRecordList.length > 0) {
    //         let upperLevelPkList = [];
    //         let lowerLevelPkList = [];
    //
    //         for (let i = 0; i < this.domain.currentSelectedUpdateTcBomRecordList.length; ++i) {
    //             if (!upperLevelPkList.includes(this.domain.currentSelectedUpdateTcBomRecordList[i].snUpperLevelpk)) {
    //                 upperLevelPkList.push(this.domain.currentSelectedUpdateTcBomRecordList[i].snUpperLevelpk);
    //             }
    //             if (!lowerLevelPkList.includes(this.domain.currentSelectedUpdateTcBomRecordList[i].snLowerLevelpk)) {
    //                 lowerLevelPkList.push(this.domain.currentSelectedUpdateTcBomRecordList[i].snLowerLevelpk);
    //             }
    //         }
    //
    //         var updateSeletedListRow = angular.copy(this.domain.selectedListRow);
    //
    //         if (updateSeletedListRow.dateModified) {
    //             updateSeletedListRow.dateModified = this.dateToFrmtDateDetailedWithoutAmPm(updateSeletedListRow.dateModified);
    //         }
    //
    //         const params = {
    //             "itemMaster":       updateSeletedListRow,
    //             "upperLevelPkList": upperLevelPkList,
    //             "lowerLevelPkList": lowerLevelPkList,
    //             "businessUnit":     this.userData.businessUnit
    //         };
    //
    //         return this.itemMasterService.updateTcBomRecordsForItemMasterTcReqChange(params).then(data => {
    //             if (data.data.message) {
    //                 this.showWarningMessage(data.data.message);
    //             } else {
    //                 // success
    //             }
    //         });
    //     }
    // }
    //
    // getUpdateTcBomGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig();
    //     gridConfig.columns = this.itemMasterService.getUpdateTcBomListGridColumns(this.vari[0]);
    //     gridConfig.height = 400;
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     gridConfig.selection = {
    //         "mode": 'multiple'
    //     };
    //     let superContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         superContentReady(e);
    //         let keys = e.component.getSelectedRowKeys();
    //         if (self.domain.firstLoad && keys.length > 0) {
    //             e.component.deselectRows(keys);
    //             keys = [];
    //         }
    //         self.domain.firstLoad = false;
    //         if (self.domain.updateTcBomLowerList && self.domain.updateTcBomLowerList.length > 0) {
    //             let filter = e.component.getCombinedFilter();
    //             let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
    //
    //             if (keys.length == 0 && angular.equals(self.domain.currentSelectedUpdateTcBomRecord, {})) {
    //                 e.component.selectRowsByIndexes(0);
    //                 self.domain.currentSelectedUpdateTcBomRecord = e.component.getSelectedRowsData(0)[0];
    //                 self.domain.currentSelectedUpdateTcBomRecordIndex = self.domain.updateTcBomListGridDataResult.indexOf(self.domain.currentSelectedUpdateTcBomRecord);
    //             } else {
    //                 this.changeSelectedBomRecord(self.domain.currentSelectedUpdateTcBomRecordIndex);
    //             }
    //
    //             self.domain.mapSource.filter(filter ? filter : null);
    //             self.domain.mapSource.sort(sortOptions ? sortOptions : null);
    //
    //             self.domain.updateTcBomListGridDataResult = self.domain.mapSource.store()._array;
    //
    //             if (filter || sortOptions) {
    //                 self.domain.mapSource.load().done(function (items) {
    //                     self.domain.updateTcBomListGridDataResult = items;
    //                     self.domain.currentSelectedUpdateTcBomRecordIndex = 0;
    //                     self.changeSelectedBomRecord(self.domain.currentSelectedUpdateTcBomRecordIndex);
    //                 });
    //             }
    //         }
    //     };
    //
    //     gridConfig.onSelectionChanged = (e) => {
    //         this.domain.currentSelectedUpdateTcBomRecordList = e.selectedRowsData;
    //         if (this.domain.currentSelectedUpdateTcBomRecordList.length == 1) {
    //             self.domain.currentSelectedUpdateTcBomRecord = e.selectedRowsData[0];
    //             self.domain.currentSelectedUpdateTcBomRecordIndex = self.domain.updateTcBomListGridDataResult.indexOf(e.selectedRowsData[0]);
    //         } else {
    //             self.domain.currentSelectedUpdateTcBomRecord = {};
    //             self.domain.currentSelectedUpdateTcBomRecordIndex = -1;
    //         }
    //     };
    //
    //     gridConfig.onRowClick = (e) => {
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             self.domain.currentSelectedUpdateTcBomRecord = e.data;
    //             self.domain.currentSelectedUpdateTcBomRecordIndex = self.domain.updateTcBomListGridDataResult.indexOf(e.data);
    //         }
    //     };
    //
    //     return gridConfig;
    // }
    //
    // allowFirstAndPrev() {
    //     return !(this.domain.currentSelectedUpdateTcBomRecordList.length < 2 &&
    //         this.domain.updateTcBomListGridDataResult.length > 0 &&
    //         this.domain.currentSelectedUpdateTcBomRecordIndex > 0);
    // }
    //
    // allowLastAndNext() {
    //     return !(this.domain.currentSelectedUpdateTcBomRecordList.length < 2 &&
    //         this.domain.updateTcBomListGridDataResult.length > 0 &&
    //         this.domain.currentSelectedUpdateTcBomRecordIndex < this.domain.updateTcBomListGridDataResult.length - 1);
    // }
    //
    // moveToFirstRecord() {
    //     this.domain.currentSelectedUpdateTcBomRecordIndex = 0;
    //     this.changeSelectedBomRecord(this.domain.currentSelectedUpdateTcBomRecordIndex);
    // }
    //
    // moveToPrevRecord() {
    //     this.domain.currentSelectedUpdateTcBomRecordIndex--;
    //     this.changeSelectedBomRecord(this.domain.currentSelectedUpdateTcBomRecordIndex);
    // }
    //
    // moveToNextRecord() {
    //     this.domain.currentSelectedUpdateTcBomRecordIndex++;
    //     this.changeSelectedBomRecord(this.domain.currentSelectedUpdateTcBomRecordIndex);
    // }
    //
    // moveTolastRecord() {
    //     this.domain.currentSelectedUpdateTcBomRecordIndex = this.domain.updateTcBomListGridDataResult.length - 1;
    //     this.changeSelectedBomRecord(this.domain.currentSelectedUpdateTcBomRecordIndex);
    // }
    //
    // changeSelectedBomRecord(idx) {
    //     this.domain.currentSelectedUpdateTcBomRecord = this.domain.updateTcBomListGridDataResult[idx];
    //     let dataGrid = getGridInstance(this.updateTcBomGridContainer);
    //     dataGrid.selectRows(this.domain.currentSelectedUpdateTcBomRecord, false);
    // }
    //
    // validatePnScreenFields(record) {
    //     let error = false;
    //     let showError = false;
    //     if (!record || !record.partNumber) {
    //         this.messageDialogBoxService.show(this.getVariMessage("PART_NUMBER_CANNOT_BE_EMPTY"), this.enums.MESSAGE_DIALOG_BOX.OK);
    //         error = true;
    //     } else if (record.routeCodeSn && !(record.routeNumber > 0)) {
    //         this.messageDialogBoxService.show(this.getVariMessage("ROUTE_CODE_MUST_BE_GREATER_THAN_ZERO"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //             setTimeout( function () {
    //                 $("#routeNumber").focus();
    //             }, 0);
    //         });
    //         error = true;
    //     } else if (!record.partFamily && record.serialNumberUniqueness == "F") {
    //         this.messageDialogBoxService.show(this.getVariMessage("ENTER_PART_FAMILY"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //             this.itemMasterScope.$broadcast( 'ERROR_ON_SAVE', "ENTER_PART_FAMILY" );
    //         });
    //         error = true;
    //     } else if (this.userData.businessUnitObj.activateSnSpecialChars == "T" && record.allowSnSpecialChars == "F" && record.autoGenSnWorkOrder != 'T') {
    //         let specialCharArray = this.userData.businessUnitObj.specialCharacters.split(',');
    //         for (let i = 0;i < specialCharArray.length && !error ;i++) {
    //             if (this.checkSpecialCharsInSerialNumber("startingSerialNumber", specialCharArray[i], record)) {
    //                 error = true;
    //                 this.messageDialogBoxService.show(this.getVariMessage("SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_START_SN"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //                     this.itemMasterScope.$broadcast( 'ERROR_ON_SAVE', "SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_START_SN" );
    //                 });
    //             } else if (this.checkSpecialCharsInSerialNumber("lastSerialNumberUsed", specialCharArray[i], record)) {
    //                 error = true;
    //                 this.messageDialogBoxService.show(this.getVariMessage("SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_LAST_SN"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //                     this.itemMasterScope.$broadcast( 'ERROR_ON_SAVE', "SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_LAST_SN" );
    //                 });
    //             } else if (this.checkSpecialCharsInSerialNumber("endingSerialNumber", specialCharArray[i], record)) {
    //                 error = true;
    //                 this.messageDialogBoxService.show(this.getVariMessage("SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_END_SN"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //                     this.itemMasterScope.$broadcast( 'ERROR_ON_SAVE', "SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_END_SN" );
    //                 });
    //             }
    //         }
    //         if (!error && record.autoGenSerialNumber && record.autoGenSerialNumber != "O" && !record.patternNumber) {
    //             error = true;
    //             this.messageDialogBoxService.show(this.getVariMessage("ENTER_SERIAL_NUMBER_PATTERN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
    //                 this.itemMasterScope.$broadcast('ERROR_ON_SAVE', "ENTER_SERIAL_NUMBER_PATTERN");
    //             });
    //         } else if (!error && record.autoGenSerialNumber && record.autoGenSerialNumber == "S" && !record.startingSerialNumber) {
    //             error = true;
    //             this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_STARTING_SERIAL_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
    //                 this.itemMasterScope.$broadcast('ERROR_ON_SAVE', "ENTER_VALID_STARTING_SERIAL_NUMBER");
    //             });
    //         }
    //     } else if (record.autoGenSerialNumber && record.autoGenSerialNumber != "O" && !record.patternNumber && record.autoGenSnWorkOrder != 'T') {
    //         error = true;
    //         this.messageDialogBoxService.show(this.getVariMessage("ENTER_SERIAL_NUMBER_PATTERN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
    //             this.itemMasterScope.$broadcast('ERROR_ON_SAVE', "ENTER_SERIAL_NUMBER_PATTERN");
    //         });
    //     } else if (record.autoGenSerialNumber && record.autoGenSerialNumber != "O" && !record.startingSerialNumber &&
    //         record.serialNumberUniqueness != "F" && record.autoGenSnWorkOrder != 'T') {
    //         error = true;
    //         this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_SERIAL_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //             this.itemMasterScope.$broadcast( 'ERROR_ON_SAVE', "ENTER_VALID_SERIAL_NUMBER" );
    //         });
    //     }
    //
    //     return error;
    // }
    //
    // checkSpecialCharsInSerialNumber(serialNumberProperty, specialChar, record) {
    //     if (record[serialNumberProperty] && record[serialNumberProperty].includes(specialChar)) {
    //         return true;
    //     }
    //     return false;
    // }
    //
    // // checkGoingToStateToSaveModifiedData () {
    // //     let goingToState = super.getGoingToState();
    // //     if ( goingToState == "app.itemmaster.itemmasterpartnumber"
    // //         || goingToState == "app.itemmaster.itemmastersncontrol"
    // //         || goingToState == "app.itemmaster.itemmasteropportunitycount"
    // //         || goingToState == "app.itemmaster.itemmasterintegration") {
    // //         return false;
    // //     }
    // //     return true;
    // // }
    //
    // //Hold Release code
    // dataChanged () {
    //     this.isDataModified = true;
    // }
    //
    // itemHoldAttachmentSaveEvent(attachmentGrp) {
    //     this.currentHoldRecord.attachGrpReason = attachmentGrp;
    //     this.currentHoldRecord.isAttachmentRevised = "T";
    //     this.dataChanged();
    // }
    //
    // memoTextChanged() {
    //     this.currentHoldRecord.memoText = this.reasonForHoldCurrentRecord;
    //     this.currentHoldRecord.isTextRevised = "T";
    //     this.dataChanged();
    // }
    //
    // holdPart() {
    //     if (this.domain.selectedListRow && this.domain.selectedListRow.partIsOnHold == "F") {
    //         let itemMasterHold = {
    //             "gItemMasterHoldPk":        0,
    //             "holdsn":                   0,
    //             "partNumber":               this.domain.selectedListRow.partNumber,
    //             "businessUnit":             this.domain.selectedListRow.businessUnit,
    //             "revision":                 1,
    //             "holdWoClose":              "F",
    //             "holdSnAssign":             "F",
    //             "holdCompleteConfig":       "F",
    //             "holdDeviceApproval":       "F",
    //             "holdConfigLower":          "F",
    //             "holdInternalSn":           "F",
    //             "holdScanStock":            "F",
    //             "holdTestInspect":          "F",
    //             "holdCompleteInspect":      "F",
    //             "holdRiInspect":            "F",
    //             "reasonForHoldMtsn":        0,
    //             "attachGrpReason":          0,
    //             "holdCompleteSfeOperation": "F",
    //             "holdBeginInspect":         "F",
    //             "holdBeginRiInspect":       "F",
    //             "holdBeginSfeOperation":    "F",
    //             //nonDB fields
    //             "isTextRevised":            "F",
    //             "isAttachmentRevised":      "F",
    //             "memoText":                 ""
    //         };
    //         this.currentHoldRecord = {};
    //         this.currentHoldRecord = angular.copy(itemMasterHold);
    //         this.disableItemControlFields = false;
    //         if (this.userData.consolidatedSecurityGroup.allowPartHoldRelease == "F") {
    //             this.disableItemControlFields = true;
    //         }
    //         this.domain.disableItemControlFields = this.disableItemControlFields;
    //         this.isDataModified = true;
    //         angular.element("#itemMasterControlHoldModal").modal("show");
    //         this.loadMemoText(this.currentHoldRecord);
    //         this.formatDates(this.currentHoldRecord);
    //         this.itemHoldControlAttachSettings.attachmentGrp = this.currentHoldRecord.attachGrpReason;
    //         this.itemHoldControlAttachSettings.isViewOnly = false;
    //     }
    // }
    //
    // holdOrReleasePartSaveData() {
    //     if (this.currentHoldRecord && this.currentHoldRecord.gItemMasterHoldPk > 0) {
    //         this.saveItemControlData(this.currentHoldRecord, "");
    //     } else if (this.currentHoldRecord && this.currentHoldRecord.gItemMasterHoldPk == 0) {
    //         this.saveItemControlData(this.currentHoldRecord, "HOLD");
    //     }
    // }
    //
    // saveItemControlData(currentHoldRecord, operationType) {
    //     if (this.isDataModified || operationType == "RELEASE") {
    //         let params = {
    //             "isCreating":      (currentHoldRecord && currentHoldRecord.gItemMasterHoldPk != 0 && currentHoldRecord.gItemMasterHoldPk > 0 ) ? false : true,
    //             "isUpdating":      (currentHoldRecord && currentHoldRecord.gItemMasterHoldPk > 0) ? true : false,
    //             "gItemMasterHold": currentHoldRecord,
    //             "gItemMaster":     this.domain.selectedListRow,
    //             "operationType":   operationType
    //         };
    //         params.gItemMaster.dateModified = this.dateToFrmtDate(params.gItemMaster.dateModified);
    //         this.dataService.saveOrUpdateItemMasterHold(params).then(data =>{
    //             if (data.data.message) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element("#itemMasterParentWarningModal").modal("show");
    //             } else {
    //                 //update itemmaster
    //                 if ((operationType == "HOLD" || operationType == "RELEASE") && data.data.gItemMaster) {
    //                     data.data.gItemMaster.dateModified = new Date(data.data.gItemMaster.dateModified);
    //                     this.domain.currentGridResults[this.domain.currentItemMasterRecordIndex] = data.data.gItemMaster;
    //                     this.domain.selectedListRow = data.data.gItemMaster;
    //                     let index = this.domain.itemMasterGridData.findIndex(record => record.gitemMasterPk == this.domain.selectedListRow.gitemMasterPk);
    //                     if (index != -1) {
    //                         this.domain.itemMasterGridData.splice(index, 1, data.data.gItemMaster);
    //                     }
    //                     this.domain.itemMasterList[this.domain.currentItemMasterRecordIndex] = data.data.gItemMaster;
    //                 }
    //                 this.itemMasterScope.$broadcast( 'LOAD_ITEM_MASTER_HOLD_DATA' );
    //             }
    //         });
    //     }
    // }
    //
    // formatDates(record) {
    //     this.dateModified = this.dateToFrmtDateDetailed(record.dateModified);
    //     this.dateHeld = this.dateToFrmtDateDetailed(record.dateHeld);
    //     this.dateReleased = this.dateToFrmtDateDetailed(record.dateReleased);
    // }
    //
    // loadMemoText (cuurentRecord) {
    //     if (cuurentRecord) {
    //         let memoRequestDto = {
    //             "moduleType":   "G",
    //             "rStatus":      "A",
    //             "mtsn":         cuurentRecord.reasonForHoldMtsn,
    //             "businessUnit": cuurentRecord.businessUnit
    //         };
    //         if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
    //             this.dataService.getMemo( memoRequestDto )
    //                 .then( data => {
    //                     this.reasonForHoldCurrentRecord = data.data.memoHtml;
    //                 } );
    //         } else {
    //             this.reasonForHoldCurrentRecord = "";
    //         }
    //     } else {
    //         this.reasonForHoldCurrentRecord = "";
    //     }
    // }
    //
    // initAttachmentBars () {
    //     this.itemHoldControlAttachSettings = {
    //         "isViewOnly":          false,
    //         "moduleType":          "G",
    //         "canInsertAttachment": false,
    //         "maxAttachmentSize":   0,
    //         "allowProprietary":    false,
    //         "canShowProprietary":  false,
    //         "businessUnit":        "",
    //         "attachmentGrp":       0,
    //         "viewingDoc":          false,
    //     };
    //
    //     this.setupAttachBars( this.itemHoldControlAttachSettings );
    // }
    //
    // getListGridColumns(lang) {
    //     let columns = [
    //         {
    //             "alignment": 'center',
    //             "dataField": 'partNumber',
    //             "caption":   lang.PART_NUMBER
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'partDesc',
    //             "caption":   lang.DESCRIPTION
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'businessUnit',
    //             "caption":   lang.BUSINESS_UNIT
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'partIsOnHold',
    //             "caption":   lang.ON_HOLD
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'mslLevel',
    //             "caption":   lang.MOISTURE_SENSITIVITY_LEVEL
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'partRevision',
    //             "caption":   lang.PART_REVISION
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'partCriticalityCode',
    //             "caption":   lang.PART_CRITICALITY_CODE
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'appliesToFracas',
    //             "caption":            lang.APPLIES_TO_FRACAS,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.appliesToFracas == 'T' || data.appliesToFracas == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'unitOfMeasure',
    //             "caption":   lang.UNIT_OF_MEASURE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'commRefNum',
    //             "caption":   lang.COMMODITY_CODE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'classCode',
    //             "caption":   lang.ITEM_CLASS_CODE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'invCode',
    //             "caption":   lang.INVENTORY_CODE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'partGroup',
    //             "caption":   lang.PART_GROUP
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'factoryCode',
    //             "caption":   lang.FACTORY_CODE,
    //
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'routeCodeSn',
    //             "caption":   lang.ROUTE_CODE,
    //
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'routeNumber',
    //             "caption":   lang.ROUTE_NUMBER,
    //
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'partBuyer',
    //             "caption":   lang.BUYER,
    //
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'partPlanner',
    //             "caption":   lang.PLANNER,
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'prodGroup',
    //             "caption":   lang.PRODUCT_GROUP,
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'productSubgroup',
    //             "caption":   lang.PRODUCT_SUB_GROUP,
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'shelfLife',
    //             "caption":   lang.SHELF_LIFE_DAYS
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'patternNumber',
    //             "caption":   lang.SN_PATTERN_FORMAT
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'classKDefectLimit',
    //             "caption":   lang.CLASS_K_DEFECT_LIMIT,
    //             "width":     192
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'excessiveReworkLimit',
    //             "caption":   lang.EXCESSIVE_REWORK_LIMIT,
    //             "width":     166
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'excessiveDeliddingLimit',
    //             "caption":   lang.EXCESSIVE_DELIDDING_LIMIT,
    //             "width":     160
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'tariffCode',
    //             "caption":   lang.TARIFF_CODE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'whoModified',
    //             "caption":   lang.WHO_MODIFIED,
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'dateModified',
    //             "caption":   lang.DATE_MODIFIED,
    //             "dataType":  "date"
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'modelNumber',
    //             "caption":   lang.END_USE_PART_NUMBER
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'endUsePartModelNumberLoginId',
    //             "caption":   lang.END_USE_PART_MODEL_NUMBER_LOGIN_ID
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'designAuthority',
    //             "caption":   lang.DESIGN_AUTHORITY
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'traceBySerialNumber',
    //             "caption":            lang.TRACE_BY_SERIAL_NUMBER,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'traceByLotCode',
    //             "caption":            lang.TRACE_BY_LOT_CODE,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.traceByLotCode == 'T' || data.traceByLotCode == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'traceByDateCode',
    //             "caption":            lang.TRACE_BY_DATE_CODE,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.traceByDateCode == 'T' || data.traceByDateCode == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'traceByReceiverNumber',
    //             "caption":            lang.TRACE_BY_RECEIVER_NUMBER,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.traceByReceiverNumber == 'T' || data.traceByReceiverNumber == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'traceByHeatCode',
    //             "caption":            lang.TRACE_BY_HEAT_CODE,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.traceByHeatCode == 'T' || data.traceByHeatCode == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'traceByTraceCode',
    //             "caption":            lang.TRACE_BY_TRACE_CODE,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.traceByTraceCode == 'T' || data.traceByTraceCode == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'traceByWorkOrder',
    //             "caption":            lang.TRACE_BY_WORK_ORDER,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.traceByWorkOrder == 'T' || data.traceByWorkOrder == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'traceByUid',
    //             "caption":            lang.TRACE_BY_UID,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.traceByUid == 'T' || data.traceByUid == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'itemMake',
    //             "caption":            lang.ITEM_MAKE,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.itemMake == 'T' || data.itemMake == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'itemBuy',
    //             "caption":            lang.ITEM_BUY,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.itemBuy == 'T' || data.itemBuy == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'itemCfeGfe',
    //             "caption":            lang.ITEM_CFE_GFE,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.itemCfeGfe == 'T' || data.itemCfeGfe == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'inspRequired',
    //             "caption":            lang.INSP_REQUIRED,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.inspRequired == 'T' || data.inspRequired == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'riPlanningRequired',
    //             "caption":            lang.RI_PLANNING_REQUIRED,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.riPlanningRequired == 'T' || data.riPlanningRequired == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'autoGenSerialNumber',
    //             "caption":            lang.AUTO_GEN_SERIAL_NUMBER,
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = "";
    //                 if (data.autoGenSerialNumber == "O") {
    //                     cellvalue = "Off";
    //                 } else if (data.autoGenSerialNumber == "S") {
    //                     cellvalue = "From Screen";
    //                 } else if (data.autoGenSerialNumber == "I") {
    //                     cellvalue = "From Interface";
    //                 }
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'startingSerialNumber',
    //             "caption":   lang.STARTING_SERIAL_NUMBER
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'lastSerialNumberUsed',
    //             "caption":   lang.LAST_SERIAL_NUMBER_USED
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'serialNumberUniqueness',
    //             "caption":   lang.SERIAL_NUMBER_UNIQUENESS
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'proprietary',
    //             "caption":            lang.PROPRITARY_EXPORT_RESTRICTED,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.proprietary == 'T' || data.proprietary == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'countryCode',
    //             "caption":   lang.COUNTRY_CODE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'drawingNumber',
    //             "caption":   lang.DRAWING_NUMBER
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'lineReplaceableUnit',
    //             "caption":   lang.LINE_REPLACEABLE_UNIT
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'configurationRequired',
    //             "caption":            lang.CONFIGURATION_REQUIRED,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.configurationRequired == 'T' || data.configurationRequired == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'prvntWoCloseOpenIp',
    //             "caption":            lang.PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_OPEN_IP_TRANSACTION_EXIST,
    //             "width":              216,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.prvntWoCloseOpenIp == 'T' || data.prvntWoCloseOpenIp == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'prvntWoCloseOpenNc',
    //             "caption":            lang.PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_OPEN_NCS_EXIST,
    //             "width":              205,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.prvntWoCloseOpenNc == 'T' || data.prvntWoCloseOpenNc == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'prvntWoCloseMissingConfig',
    //             "caption":            lang.PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_PART_REQUIRES_A_CONFIGURATION_AND_NONE_EXIST,
    //             "width":              252,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.prvntWoCloseMissingConfig == 'T' || data.prvntWoCloseMissingConfig == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'prvntWoCloseIncompConfig',
    //             "caption":            lang.PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_INCOMPLETE_CONFIGURATIONS_EXIST,
    //             "width":              232,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.prvntWoCloseIncompConfig == 'T' || data.prvntWoCloseIncompConfig == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'prvntWoCloseDeviceConfig',
    //             "caption":            lang.PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_DEVICE_APPROVAL_IS_NOT_COMPLETED,
    //             "width":              212,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.prvntWoCloseDeviceConfig == 'T' || data.prvntWoCloseDeviceConfig == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'prvntWoCloseRoutedQty',
    //             "caption":            lang.PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_EACH_ROUTED_OPERATION_CODE_DOES_NOT_HAVE_FULL_ORDER_QUANTITY_COMPLETE,
    //             "width":              287,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.prvntWoCloseRoutedQty == 'T' || data.prvntWoCloseRoutedQty == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'traceByShelfLife',
    //             "caption":            lang.TRACE_BY_SHELF_LIFE,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.traceByShelfLife == 'T' || data.traceByShelfLife == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'lifeCycleDuration',
    //             "caption":   lang.LIFE_CYCLE_DURATION,
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'timeControlledItem',
    //             "caption":            lang.TIME_CONTROLLED_ITEM,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.timeControlledItem == 'T' || data.timeControlledItem == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'softwareRequired',
    //             "caption":            lang.SOFTWARE_REQUIRED,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.softwareRequired == 'T' || data.softwareRequired == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'hazmatControlled',
    //             "caption":            lang.HAZMAT_CONTROLLED,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.hazmatControlled == 'T' || data.hazmatControlled == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'msdsNumber',
    //             "caption":   lang.MSDS_NUMBER
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'nationalStockNumber',
    //             "caption":   lang.NATIONAL_STOCK_NUMBER
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'softwareType',
    //             "caption":            lang.SOFTWARE_TYPE,
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = "";
    //                 if (data.softwareType == "N") {
    //                     cellvalue = lang.N_A;
    //                 } else if (data.softwareType == "C") {
    //                     cellvalue = lang.CSC;
    //                 } else if (data.softwareType == "I") {
    //                     cellvalue = lang.CSCI;
    //                 }
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'itemType',
    //             "caption":            lang.ITEM_TYPE,
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = "";
    //                 if (data.itemType == "E") {
    //                     cellvalue = lang.ENGINEERING;
    //                 } else if (data.itemType == "M") {
    //                     cellvalue = lang.MANUFACTURING;
    //                 } else if (data.itemType == "P") {
    //                     cellvalue = lang.PHANTOM;
    //                 } else if (data.itemType == "R") {
    //                     cellvalue = lang.REPAIR;
    //                 }
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'cotsItem',
    //             "caption":   lang.COTS_ITEM
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'promptCustSnInfo',
    //             "caption":            lang.PROMPT_FOR_CUSTOMER_SN_INFO_DURING_SERIAL_NUMBER_ASSIGNMENT,
    //             "width":              205,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.promptCustSnInfo == 'T' || data.promptCustSnInfo == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'allowQtyGreaterThanOne',
    //             "caption":            lang.ALLOW_QUANTITIES_GREATER_THAN_ONE,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.allowQtyGreaterThanOne == 'T' || data.allowQtyGreaterThanOne == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'manageByAssetNumber',
    //             "caption":            lang.MANAGE_BY_ASSET_NUMBER,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.manageByAssetNumber == 'T' || data.manageByAssetNumber == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'externallyManaged',
    //             "caption":            lang.EXTERNALLY_MANAGED,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.externallyManaged == 'T' || data.externallyManaged == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'customerReportable',
    //             "caption":            lang.CUSTOMER_REPORTABLE,
    //             "dataType":           "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.customerReportable == 'T' || data.customerReportable == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'receivingOpportunityCount',
    //             "caption":   lang.RECEIVING_OPPORUNITY_COUNT
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'suppressMatAllocToHost',
    //             "caption":            lang.SUPPRESS_MATERIAL_ALLOCATION_TO_HOST,
    //             "dataType":           'boolean',
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.suppressMatAllocToHost == 'T' || data.suppressMatAllocToHost == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //
    //     ];
    //     return columns;
    // }
    //
    // getEditorConfig() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 250;
    //     editorConfig.onContentReady = (e) => {
    //         let instance = e.component;
    //         let quillInstane = instance.getQuillInstance();
    //         quillInstane.on('text-change', function(delta, oldDelta, source) {
    //             if (source == 'user') {
    //                 self.memoTextChanged();
    //             }
    //         });
    //     };
    //     editorConfig.readOnly = 'vm.domain.disableItemControlFields';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.reasonForHoldCurrentRecord',
    //         "readOnly": 'vm.disableItemControlFields',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }
    //
    // validateSnScreenFields(record) {
    //     let error = false;
    //     if (record.allowDupLlForAQty == "T" && (this.isNullOrEmpty(record.allowDupLlForQty) || record.allowDupLlForQty < 1)) {
    //         error = true;
    //         let message = this.getVariMessage("MAXIMUM_NUMBER_ALLOWED_PER_SERIAL_NUMBER_NEEDS_TO_BE_GREATER_THAN_ZERO");
    //         this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //             setTimeout( function () {
    //                 angular.element("#maxAllowedSn").trigger('focus');
    //             }, 0);
    //         });
    //     }
    //     if (record.autoGenSnWorkOrder == 'T' && this.isNullOrEmpty(record.woSnSuffPattern)) {
    //         error = true;
    //         let message = this.getVariMessage("ENTER_VALID_WO_DASH_NUMBER");
    //         this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
    //             setTimeout( function () {
    //                 angular.element("#dashNumSuff").trigger('focus');
    //             }, 0);
    //         });
    //     }
    //     return error;
    // }
    //
    // intervalControlValidation() {
    //     this.domain.intervalControlDataFail = null;
    //     for (let item of this.domain.intervalControlListGridData) {
    //         if (this.isNullOrEmpty(item.interval)) {
    //             this.domain.intervalControlDataFail = {
    //                 "column": "interval",
    //                 "record": angular.copy(item)
    //             };
    //             break;
    //         } else if ((item.lifeLimited == 'T' || item.lifeLimited == true) && this.isNullOrEmpty(item.lifeLimit)) {
    //             this.domain.intervalControlDataFail = {
    //                 "column": "lifeLimit",
    //                 "record": angular.copy(item)
    //             };
    //             break;
    //         } else {
    //             continue;
    //         }
    //     }
    //     if (this.domain.intervalControlDataFail) {
    //         this.messageDialogBoxService.show(this.getVariMessage("PLEASE_FILL_IN_ALL_REQUIRED_FIELDS"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
    //             this.timeout(() => {
    //                 let dataGrid = getGridInstance(this.domain.intervalControlListGridContainer);
    //                 let index = dataGrid.getRowIndexByKey(this.domain.intervalControlDataFail.record);
    //                 dataGrid.focus(dataGrid.getCellElement(index, this.domain.intervalControlDataFail.column));
    //                 dataGrid.editCell(index, this.domain.intervalControlDataFail.column);
    //             }, 100);
    //         });
    //         return false;
    //     } else {
    //         return true;
    //     }
    // }
}
