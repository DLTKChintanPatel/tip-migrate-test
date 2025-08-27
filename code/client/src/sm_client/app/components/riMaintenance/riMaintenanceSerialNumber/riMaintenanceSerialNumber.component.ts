// LINT_TAG D7F1288B43E78B65BAFE2FED668492D350B69910FC4C020C0388DD5A00C7D001
'use strict';
// TODO: Fix hlog import - import $log from "hlog";

import { RiMaintenanceCommonController } from '../riMaintenanceCommon.controller';
import { Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiMaintenanceSerialNumberService } from './riMaintenanceSerialNumber.service';
import { RiMaintenanceDomain } from '../riMaintenance.domain';
import { ReceivingMaintenanceService } from '../riMaintenance.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { getSerialsFromFile } from 'src/sm_client/app/utils/fileReadUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { RiTransact } from 'src/sm_client/app/common/dataservice/domain/riTransact.model';
import { TraceableElementDTO } from 'src/sm_client/app/common/dataservice/dto/traceableElementDTO.model';
let childScope;
@Component({
    selector: 'tip-ri-maintenance-serial-number',
    templateUrl: './riMaintenanceSerialNumber.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        
        FormsModule
    ]    
})
export class RiMaintenanceSerialNumber extends  RiMaintenanceCommonController implements OnInit, OnDestroy{
    @Input() lang: any;
    @Output() saveEvent = new EventEmitter<any>();
    @Output() confirmModalYesEvent = new EventEmitter<any>();
    @Output() confirmModalNoEvent = new EventEmitter<any>();
    @Output() warningModalOkEvent = new EventEmitter<any>();
    serialNumberParams:any;
    currentSelectedSNRecord:RiTransact;
    RISerialGridContainer:string;
    fromState:string;
    stateParams:any;
    RISerialData:RiTransact[];
    serialGridConfig:TipGridConfig<any>;
    invalidSerialRange:boolean;
    invalidInput:boolean;
    infoMessage:string;
    invalidSerialRangeMessage:string;
    disOkRemoveSerialBtn: boolean;
    @ViewChild('confirmModalRiSerial', { static: false }) confirmModal: ElementRef;
    @ViewChild('rimaintenanceserialnumber', { static: false }) riMaintenanceSerialNumber: ElementRef;
    @ViewChild('warningModalRiSerial', { static: false }) warningModalRiSerial: ElementRef;
    @ViewChild('warningMessRiSerial', { static: false }) warningMessRiSerial: ElementRef;
    constructor(public riMaintenanceSerialNumberService: RiMaintenanceSerialNumberService, public riMaintenanceDomain: RiMaintenanceDomain,  public riMaintenanceService: ReceivingMaintenanceService, public tipSharedService: TipSharedService) {
        super("riMaintenanceSerialNumber", riMaintenanceService,  riMaintenanceDomain, tipSharedService);
        this.domain = riMaintenanceDomain;
    }
    ngOnInit(): void {
       super.onInit();
       this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
       this.fromState = this.stateParams.fromState;
       let self = this;
       this.serialNumberParams = {};
       this.currentSelectedSNRecord = {};
       this.RISerialGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_ADD_REMOVE_SERIAL_NUMBER_GRID_CONTAINER;
       childScope = this;
      
       this.loadSerialGrid();
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }

    loadSerialGrid() {
        this.serialGridConfig = this.getSerialGridConfig();
        this.RISerialData = this.objectIsEmpty(this.domain.modifiedRiIdentRec.transactList) ? [] : lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
        this.clearSerialFields();
        this.serialNumberParams.numberOfSn = this.RISerialData.length;
        this.disOkRemoveSerialBtn = this.serialNumberParams.numberOfSn == 0;
    }

    clearSerialFields() {
        setTimeout(()=>{
            this.serialNumberParams = {
                "lotQty":         this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.lotQty : this.domain.currentSelectedRI.lotQty,
                "partNumber":     this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.partNumber : this.domain.currentSelectedRI.partNumber,
                "numberOfSn":     this.RISerialData.length,
                "serialPattern":  '',
                "startSerialNum": '',
                "endSerialNum":   ''
            };
        }, 0);
    }

    clickOK() {
        if (this.validateSerialList()) {
           this.saveEvent.emit(this.RISerialData);
        }
        this.hideRiMaintenanceSerialNumberModal();
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        let lotQty = this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.lotQty : this.domain.currentSelectedRI.lotQty;
        getSerialsFromFile().then((serials: string[] ) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.RISerialData.map(item => item.beginningSn),
                    "quantity":              lotQty,
                    "serialPattern":         this.serialNumberParams.serialPattern,
                    "moduleType":            'RI',
                    "partNumber":            this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.partNumber : this.domain.currentSelectedRI.partNumber,
                    "checkDupPnSn":          this.domain.riSetup.checkDupPnSn,
                    "businessUnit":          this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.businessUnit : this.domain.currentSelectedRI.businessUnit
                };
                this.riMaintenanceSerialNumberService.validateSerialNumbers(params).subscribe(data => {
                    if (data.message) {
                        switch (data.messageCode) {
                            case 4:
                                this.invalidSerialRange = false;
                                if (this.domain.riSetup.checkDupPnSn == "M") {
                                    this.invalidInput = false;
                                    this.infoMessage = this.vari[0].DUPLICATE_SERIAL_M;
                                    ($(this.confirmModal.nativeElement) as any).modal('show');
                                }
                                if (this.domain.riSetup.checkDupPnSn == "P") {
                                    this.invalidInput = true;
                                    this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
                                   ($(this.warningMessRiSerial.nativeElement) as any).modal('show');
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
                        let originalSerialGridData: TraceableElementDTO[] = this.RISerialData.map(item => ({serialNumber: item.beginningSn}));
                        this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
                        for (let serial of data.serialNumbers) {
                            this.RISerialData.push({
                                "beginningSn":  serial,
                                "endingSn":     serial,
                                "businessUnit": this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.businessUnit : this.domain.currentSelectedRI.businessUnit
                            });
                        }
                        this.serialNumberParams.numberOfSn = this.RISerialData.length;
                        this.disOkRemoveSerialBtn = this.serialNumberParams.numberOfSn == 0;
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
      
        let lotQty = this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.lotQty : this.domain.currentSelectedRI.lotQty;
        let params = {
            "serialPattern":  this.serialNumberParams.serialPattern,
            "startingSerial": this.serialNumberParams.startSerialNum,
            "endingSerial":   this.serialNumberParams.endSerialNum,
            "quantity":       lotQty - this.RISerialData.length,
            "moduleType":     "RI",
            "checkDupPnSn":   this.domain.riSetup.checkDupPnSn,
            "businessUnit":   this.domain.currentSelectedRI.businessUnit
        };

        this.riMaintenanceSerialNumberService.getSerialNumberRange(params).subscribe(data => {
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
                            ($(this.confirmModal.nativeElement) as any).modal('show');
                        }
                        if (this.domain.riSetup.checkDupPnSn == "P") {
                            this.invalidInput = true;
                            this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;                        
                            ($(this.warningMessRiSerial.nativeElement) as any).modal('show');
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
                let originalSerialGridData: TraceableElementDTO[] = this.RISerialData.map(item => ({serialNumber: item.beginningSn}));
                this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
                let serialsList = data.serialNumbers;
                if (serialsList.length + this.serialNumberParams.numberOfSn <= lotQty) {
                    this.RISerialData = this.RISerialData.concat(serialsList.map(row => {
                        return {
                            "beginningSn":  row,
                            "endingSn":     this.serialNumberParams.endingSerial,
                            "businessUnit": this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.businessUnit : this.domain.currentSelectedRI.businessUnit
                        };
                    }));
                    this.serialNumberParams.numberOfSn = this.RISerialData.length;
                    this.disOkRemoveSerialBtn = this.serialNumberParams.numberOfSn == 0;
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
            this.disOkRemoveSerialBtn = this.serialNumberParams.numberOfSn == 0;
        }
    }

    getSerialGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.RIPurchasingDetailsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.riMaintenanceSerialNumberService.getSerialGridColumns(this.vari[0]);
        gridConfig.height = 300;
        
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedSNRecord = e.data;
            }
        };

        gridConfig.onContentReady = (e) => {
            if(this.RISerialData && this.RISerialData.length > 0) {
                e.component.selectRowsByIndexes([0]);
                this.currentSelectedSNRecord  = e.component.getSelectedRowsData()[0];  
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
        if (this.RISerialData.length > this.serialNumberParams.lotQty) {
            this.warningMessage = this.vari[0].SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY;
           ($(this.warningModalRiSerial.nativeElement) as any).modal('show');
            return false;
        }
        return true;
    }

    showRiMaintenanceSerialNumberModal() {
        setTimeout(()=>{
            ($(this.riMaintenanceSerialNumber.nativeElement) as any).modal('show');
            childScope.loadSerialGrid();
        }, 100);
    }

    hideRiMaintenanceSerialNumberModal() {
        ($(this.riMaintenanceSerialNumber.nativeElement) as any).modal('hide');
    }
}

