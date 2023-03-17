// LINT_TAG EFE9B2335750549DE1F607D9B02A8F6F35395F2E9B97DD5CB6524F157CDE17D1
'use strict';
import lodash from 'lodash';

import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ReceivingInspectionDomain } from '../../receivingInspection.domain';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { MessageDialogBoxAngularService } from '../../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { RISerialNumberService } from './RISerialNumber.service';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { getSerialsFromFile } from "src/sm_client/app/utils/fileReadUtils";
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'ri-serial-number-modal',
    templateUrl: './RISerialNumber.html'
})
export class RISerialNumber extends ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxAngularService;
    serialNumberParams: any;
    currentSelectedSNRecord: any;
    itemMaster: any;
    RISerialGridContainer: string;
    @Input() parentscope: any;
    @Output() saveEvent= new EventEmitter<any>();
    @Output() confirmModalYesEvent= new EventEmitter<any>();
    @Output() confirmModalNoEvent= new EventEmitter<any>();
    @Output() warningModalOkEvent= new EventEmitter<any>();
    serialGridConfig: TipGridConfig<any>;
    RISerialData: any[] = [];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    // warningMessRiSerial: string;
    @ViewChild('riSerialNumber') riSerialNumber: ElementRef;
    @ViewChild('confirmModalRiSerial') confirmModalRiSerial: ElementRef;
    @ViewChild('warningMessRiSerial') warningMessRiSerial: ElementRef;
    @ViewChild('warningModalRiSerial') warningModalRiSerial: ElementRef;
    invalidSerialRange: boolean;
    invalidInput: boolean;
    infoMessage: string;
    invalidSerialRangeMessage: string;

    constructor(public domain: ReceivingInspectionDomain,  public riSerialNumberService: RISerialNumberService,
        public receivingInspectionService: ReceivingInspectionService, public notificationService: NotificationService, public tipSharedService: TipSharedService) {
		super('RISerialNumber', receivingInspectionService, domain, notificationService, tipSharedService, false);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
    }

    ngOnInit(): void {
        super.onInit();
        this.serialNumberParams = {};
        this.currentSelectedSNRecord = {};
        this.itemMaster = {};
        this.RISerialGridContainer = this.enums.RI_ADD_REMOVE_SERIAL_NUMBER_GRID_CONTAINER;
        // childScope = this;
        this.clearScopeAttributes();
        this.loadItemMaster();
    }

    ngAfterViewInit(): void {
        this.loadSerialGrid();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearScopeAttributes() {
        this.parentscope = null;
        this.saveEvent = null;
        this.confirmModalYesEvent = null;
        this.confirmModalNoEvent = null;
        this.warningModalOkEvent = null;
    }

    loadSerialGrid(parentscope?, saveEvent?, confirmModalYesEvent?, confirmModalNoEvent?, warningModalOkEvent?) {
        // this.parentscope = parentscope;
        // this.saveEvent = saveEvent;
        // this.confirmModalYesEvent = confirmModalYesEvent;
        // this.confirmModalNoEvent = confirmModalNoEvent;
        // this.warningModalOkEvent = warningModalOkEvent;
        this.serialGridConfig = this.getSerialGridConfig();
        this.RISerialData = this.getRiSerialData();
        this.clearSerialFields();
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.refresh();
        }
    }

    loadItemMaster () {
        let params = {
            "partNumber":   this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.partNumber : this.domain.currentSelectedRI.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.serialNumberParams.serialPattern = "";
        return firstValueFrom(this.riSerialNumberService.getItemMaster( params )).then( data => {
            if ( data.message ) {
                this.warningMessage = this.getVariMessage( data.message );
                // showModal(this.warningMessRiSerial.nativeElement);
                showModal(this.warningMessRiSerial.nativeElement);
            } else {
                if ( data.itemMaster ) {
                    this.itemMaster = data.itemMaster;
                    this.serialNumberParams.serialPattern = this.itemMaster.patternNumber ? this.itemMaster.patternNumber : null;
                }
            }
        } );
    }

    clearSerialFields() {
        setTimeout(()=>{
            this.serialNumberParams = {
                "lotQty":         this.getLotQuantity(),
                "partNumber":     this.domain.currentSelectedRI.partNumber,
                "numberOfSn":     this.RISerialData.length,
                "serialPattern":  this.itemMaster.patternNumber ? this.itemMaster.patternNumber : '',
                "startSerialNum": '',
                "endSerialNum":   ''
            };
        }, 0);
    }

    clickOK() {
        if (this.validateSerialList()) {
            if (this.isFromRiTraceableElementSelectModal()) {
                this.parentscope.serialNumberModalClickOk(lodash.cloneDeep(this.RISerialData));
                // angular.element('#riserialnumber').modal('hide');
                hideModal(this.riSerialNumber.nativeElement);
            } else if (this.domain.initiationRecordsSavedLocally) {
                this.saveTransactListLocally();
                this.updateRiRecordLocally(this.RISerialData, true);
            } else {
                this.saveEvent.emit(lodash.cloneDeep(this.RISerialData));
                // this.parentscope[this.saveEvent](lodash.cloneDeep(this.RISerialData));
            }
        }
    }

    clickCancel() {
        if (this.parentscope.cancelSerialModal && !this.isFromRiTraceableElementSelectModal()) {
            this.parentscope.cancelSerialModal();
        }
    }

    saveTransactListLocally() {
        this.domain.modifiedRiIdentRec.transactList = lodash.cloneDeep(this.RISerialData);
        this.domain.modifiedRiIdentRec.transactList.forEach(item => item.qtySn = 1);
        // angular.element('#riserialnumber').modal('hide');
        hideModal(this.riSerialNumber.nativeElement);
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        getSerialsFromFile().then((serials: string[]) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.RISerialData.map(item => item.beginningSn),
                    "quantity":              this.getLotQuantity(),
                    "serialPattern":         this.serialNumberParams.serialPattern,
                    "moduleType":            'RI',
                    "partNumber":            this.domain.currentSelectedRI.partNumber,
                    "checkDupPnSn":          this.domain.riSetup.checkDupPnSn,
                    "businessUnit":          this.domain.currentSelectedRI.businessUnit
                };
                this.riSerialNumberService.validateSerialNumbers(params).subscribe(data => {
                    if (data.message) {
                        switch (data.messageCode) {
                            case 4:
                                this.invalidSerialRange = false;
                                if (this.domain.riSetup.checkDupPnSn == "M") {
                                    this.invalidInput = false;
                                    this.infoMessage = this.vari[0].DUPLICATE_SERIAL_M;
                                    // angular.element('#confirmModalRiSerial').modal('show');
                                    showModal(this.confirmModalRiSerial.nativeElement);
                                }
                                if (this.domain.riSetup.checkDupPnSn == "P") {
                                    this.invalidInput = true;
                                    this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
                                    // angular.element('#warningMessRiSerial').modal('show');
                                    showModal(this.warningMessRiSerial.nativeElement);
                                }
                                break;
                            default:
                                this.invalidSerialRange = true;
                                this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                                if (data.message == 'SERIAL_IS_TOO_LONG') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                                } else if (data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.errorPattern);
                                }
                        }
                    } else {
                        for (let serial of data.serialNumbers) {
                            this.RISerialData.push({
                                "beginningSn":  serial,
                                "endingSn":     serial,
                                "businessUnit": this.domain.currentSelectedRI.businessUnit
                            });
                        }
                        this.serialNumberParams.numberOfSn = this.RISerialData.length;
                        this.invalidInput = false;
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    generateSerialNums() {
        // TODO:

        if ( this.userData.businessUnitObj.activateSnSpecialChars == "T" && !( this.itemMaster.allowSnSpecialChars == 'T' ) ) {
            // check against forbidden characters
            let regExp = this.regexFromCommaList( this.userData.businessUnitObj.specialCharacters );
            if ( regExp.test( this.serialNumberParams.serialPattern ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                showModal(this.warningMessRiSerial.nativeElement);
                return;
            }
            if ( regExp.test( this.serialNumberParams.startSerialNum ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                showModal(this.warningMessRiSerial.nativeElement);
                return;
            }
            if ( regExp.test( this.serialNumberParams.endSerialNum ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                showModal(this.warningMessRiSerial.nativeElement);
                return;
            }
        }

        let params = {
            "serialPattern":  this.serialNumberParams.serialPattern,
            "startingSerial": this.serialNumberParams.startSerialNum,
            "endingSerial":   this.serialNumberParams.endSerialNum,
            "quantity":       this.getLotQuantity() - this.RISerialData.length,
            "moduleType":     "RI",
            "checkDupPnSn":   this.domain.riSetup.checkDupPnSn,
            "businessUnit":   this.domain.currentSelectedRI.businessUnit
        };

        this.riSerialNumberService.getSerialNumberRange(params).subscribe(data => {
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';

            if (data.message) {
                this.invalidSerialRange = true;
                switch (data.messageCode) {
                    case 1: {
                        let msg = this.vari[0].SN_END_MATCH_EXPECTED;
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.messageText);
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    case 4:
                        this.invalidSerialRange = false;
                        if (this.domain.riSetup.checkDupPnSn == "M") {
                            this.invalidInput = false;
                            this.infoMessage = this.vari[0].DUPLICATE_SERIAL_M;
                            // angular.element('#confirmModalRiSerial').modal('show');
                            showModal(this.confirmModalRiSerial.nativeElement);
                        }
                        if (this.domain.riSetup.checkDupPnSn == "P") {
                            this.invalidInput = true;
                            this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
                            // angular.element('#warningMessRiSerial').modal('show');
                            showModal(this.warningMessRiSerial.nativeElement);
                        }
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.message + " " + data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.vari[0][data.message] + " " + data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                }
            } else {
                let serialsList = data.serialNumbers;
                if (serialsList.length + this.serialNumberParams.numberOfSn <= this.getLotQuantity()) {
                    this.RISerialData = this.RISerialData.concat(serialsList.map(row => {
                        return {
                            "beginningSn":  row,
                            "endingSn":     this.serialNumberParams.endingSerial,
                            "businessUnit": this.domain.currentSelectedRI.businessUnit
                        };
                    }));
                    this.serialNumberParams.numberOfSn = this.RISerialData.length;
                    this.invalidInput = false;
                } else {
                    this.invalidSerialRange = true;
                    this.invalidSerialRangeMessage = this.getVariMessage('SERIAL_NUMBERS_MUST_BE_LESS_THAN_OR_EQUAL_TO_THE_LOT_QUANTITY');
                }
            }
        });
    }

    removeSerialNum() {
        if (!this.objectIsEmpty(this.currentSelectedSNRecord)) {
            this.RISerialData = this.RISerialData.filter(row => row.beginningSn != this.currentSelectedSNRecord.beginningSn);
            this.serialNumberParams.numberOfSn = this.RISerialData.length;
        }
    }

    getSerialGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.RISerialGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.riSerialNumberService.getSerialGridColumns(this.vari[0]);
        gridConfig.height = 300;
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedSNRecord = e.data;
            }
        };
        return gridConfig;
    }

    confirmModalClickYes() {
        if (this.confirmModalYesEvent) {
            this.confirmModalYesEvent.emit();
        }
    }

    confirmModalClickNo() {
        if (this.confirmModalNoEvent) {
            this.confirmModalNoEvent.emit();
        }
    }

    warningClickOk() {
        if (this.warningModalOkEvent) {
            this.warningModalOkEvent.emit();
        }
    }

    validateSerialList() {
        this.warningMessage = '';
        if (this.RISerialData.length > this.serialNumberParams.lotQty) {
            this.warningMessage = this.getVariMessage("SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY");
        } else if (this.isFromRiTraceableElementSelectModal() && this.RISerialData.length < this.serialNumberParams.lotQty) {
            this.warningMessage = this.getVariMessage("MORE_SERIAL_NUMBERS_ARE_REQUIRED_FOR_THIS_RECORD_SERIAL_ENTERED_BUT_REQUIRED_MORE");
            this.warningMessage = this.warningMessage.replace("%1%", this.RISerialData.length).replace("%2%", this.serialNumberParams.lotQty);
        }
        if (!isNullOrEmptyString(this.warningMessage)) {
            // angular.element('#warningModalRiSerial').modal('show');
            showModal(this.warningModalRiSerial.nativeElement);
            return false;
        }
        return true;
    }

    getRiSerialData() {
        let riSerialData = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        if (this.isFromRiTraceableElementSelectModal()) {
            let selectedUniqueTraceElement = this.parentscope.currentSelectedTraceableElement;
            riSerialData = this.getSerialsForCurSelectedUniqueTrace(selectedUniqueTraceElement);
        }
        return riSerialData;
    }

    getSerialsForCurSelectedUniqueTrace(selectedUniqueTraceElement) {
        let transList = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        let key = this.getUniqueKeyOfTraceableElement(selectedUniqueTraceElement);
        transList = transList.filter(item => key == this.getUniqueKeyOfTraceableElement(item) && item.beginningSn);
        return transList;
    }

    getLotQuantity() {
        return this.isFromRiTraceableElementSelectModal() ? this.parentscope.lotQty : this.domain.currentSelectedRI.lotQty;
    }

    isFromRiTraceableElementSelectModal() {
        return this.parentscope && this.parentscope.name == "riTraceableElementSelect";
    }
    
    openRISerialNumberModal(params: RiSerialNumberRequest = {}) {
        this.RISerialData = [];
        this.loadSerialGrid(params.parentscope, params.saveEvent, params.confirmModalYesEvent, params.confirmModalNoEvent, params.warningModalOkEvent);
        this.loadItemMaster();
        // angular.element('#riserialnumber').modal('show');
        showModal(this.riSerialNumber.nativeElement);
    }
}

export interface RiSerialNumberRequest {
    parentscope?: any;
    saveEvent?: any;
    confirmModalYesEvent?: any;
    confirmModalNoEvent?: any;
    warningModalOkEvent?: any;

}

