'use strict';
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ReceivingInspectionDomain } from '../../receivingInspection.domain';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { RISerialNumberService } from './RISerialNumber.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { getSerialsFromFile } from "src/sm_client/app/utils/fileReadUtils";
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { TraceableElementDTO } from 'src/sm_client/app/common/dataservice/dto/traceableElementDTO.model';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { RITraceability } from '../RITraceability/RITraceability.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { ToLowerCaseDirective } from 'src/sm_client/app/common/tipAttributeDirectives/toLowerCase/toLowerCase.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';
import { MakeValidFloatingPointData } from 'src/sm_client/app/common/tipAttributeDirectives/makeValidFloatingPointData/makeValidFloatingPointData.directive';
import { NgInitDirective } from 'src/sm_client/app/common/tipAttributeDirectives/ngInit/ngInit.directive';
import { AlphabetOnlyDirective } from 'src/sm_client/app/common/tipAttributeDirectives/alphabetOnly/alphabetOnly.directive';
import { TrimCommaSeparatedDirective } from 'src/sm_client/app/common/tipAttributeDirectives/trimCommaSeparatedString/trimCommaSeparatedString.directive';

@Component({
    selector: 'ri-serial-number-modal',
    templateUrl: './RISerialNumber.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipTrimSpaceDirective,
        TipQaUiComponent,
        TipUiSortableComponent,
        TipAttachmentBarComponent,
        TipInfoDrilldownComponent,
        RITraceability,
        CapitalizeDirective,
        TipTrueFalseValueDirective,
        ToLowerCaseDirective,
        ValidateNumber,
        MakeValidFloatingPointData,
        NgInitDirective,
        AlphabetOnlyDirective,
        TrimCommaSeparatedDirective
    ]
})
export class RISerialNumber extends ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    serialNumberParams: any;
    currentSelectedSNRecord: any;
    itemMaster: any;
    RISerialGridContainer: string;
    @Input() parentScope: any;
    @Output() saveEvent= new EventEmitter<any>();
    @Output() confirmModalYesEvent= new EventEmitter<any>();
    @Output() confirmModalNoEvent= new EventEmitter<any>();
    @Output() warningModalOkEvent= new EventEmitter<any>();
    serialGridConfig: TipGridConfig<any>;
    RISerialData: any[] = [];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild('riSerialNumber') riSerialNumber: ElementRef;
    @ViewChild('confirmModalRiSerial') confirmModalRiSerial: ElementRef;
    @ViewChild('warningMessRiSerial') warningMessRiSerial: ElementRef;
    @ViewChild('warningModalRiSerial') warningModalRiSerial: ElementRef;
    invalidSerialRange: boolean;
    invalidInput: boolean;
    infoMessage: string;
    invalidSerialRangeMessage: string;
    disOkRemoveSerialBtn: boolean;

    constructor(public domain: ReceivingInspectionDomain,  public riSerialNumberService: RISerialNumberService,
        public receivingInspectionService: ReceivingInspectionService, public notificationService: NotificationService, public tipSharedService: TipSharedService, public navigationService: NavigationService, router: Router) {
		super('RISerialNumber', receivingInspectionService, domain, notificationService, tipSharedService, false, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.serialNumberParams = {};
        this.currentSelectedSNRecord = {};
        this.itemMaster = {};
        this.RISerialGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_ADD_REMOVE_SERIAL_NUMBER_GRID_CONTAINER;
        // childScope = this;
        this.loadItemMaster();
    }

    ngAfterViewInit(): void {
        this.loadSerialGrid();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadSerialGrid() {
        this.serialGridConfig = this.getSerialGridConfig();
        this.RISerialData = this.getRiSerialData();
        this.serialNumberParams.numberOfSn = this.RISerialData.length;
        this.disOkRemoveSerialBtn = this.serialNumberParams.numberOfSn == 0;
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
                this.parentScope.serialNumberModalClickOk(lodash.cloneDeep(this.RISerialData));
                hideModal(this.riSerialNumber.nativeElement);
            } else if (this.domain.initiationRecordsSavedLocally) {
                this.saveTransactListLocally();
                this.updateRiRecordLocally(this.RISerialData, true);
            } else {
                this.saveEvent.emit(lodash.cloneDeep(this.RISerialData));
                hideModal(this.riSerialNumber.nativeElement);
            }
        }
    }

    clickCancel() {
        this.RISerialData = this.getRiSerialData();
        if (this.parentScope.cancelSerialModal && !this.isFromRiTraceableElementSelectModal()) {
            this.parentScope.cancelSerialModal();
        }
    }

    saveTransactListLocally() {
        this.domain.modifiedRiIdentRec.transactList = lodash.cloneDeep(this.RISerialData);
        this.domain.modifiedRiIdentRec.transactList.forEach(item => item.qtySn = 1);
        this.updateHostOrderNumber(this.domain.modifiedRiIdentRec.transactList);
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
                                    showModal(this.confirmModalRiSerial.nativeElement);
                                }
                                if (this.domain.riSetup.checkDupPnSn == "P") {
                                    this.invalidInput = true;
                                    this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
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
                        let originalSerialGridData: TraceableElementDTO[] = this.RISerialData.map(item => ({serialNumber: item.beginningSn}));
                        this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
                        for (let serial of data.serialNumbers) {
                            this.RISerialData.push({
                                "beginningSn":  serial,
                                "endingSn":     serial,
                                "businessUnit": this.domain.currentSelectedRI.businessUnit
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
                            showModal(this.confirmModalRiSerial.nativeElement);
                        }
                        if (this.domain.riSetup.checkDupPnSn == "P") {
                            this.invalidInput = true;
                            this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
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
                let originalSerialGridData: TraceableElementDTO[] = this.RISerialData.map(item => ({serialNumber: item.beginningSn}));
                this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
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
        let gridConfig = GridComponent.getGridDefaultConfig(this.RISerialGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.riSerialNumberService.getSerialGridColumns(this.vari[0]);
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
        this.warningMessage = '';
        if (this.RISerialData.length > this.serialNumberParams.lotQty) {
            this.warningMessage = this.getVariMessage("SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY");
        } else if (this.isFromRiTraceableElementSelectModal() && this.RISerialData.length < this.serialNumberParams.lotQty) {
            this.warningMessage = this.getVariMessage("MORE_SERIAL_NUMBERS_ARE_REQUIRED_FOR_THIS_RECORD_SERIAL_ENTERED_BUT_REQUIRED_MORE");
            this.warningMessage = this.warningMessage.replace("%1%", this.RISerialData.length).replace("%2%", this.serialNumberParams.lotQty);
        }
        if (!isNullOrEmptyString(this.warningMessage)) {
            showModal(this.warningModalRiSerial.nativeElement);
            return false;
        }
        return true;
    }

    getRiSerialData() {
        let riSerialData = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        if (this.isFromRiTraceableElementSelectModal()) {
            let selectedUniqueTraceElement = this.parentScope.currentSelectedTraceableElement;
            riSerialData = this.getSerialsForCurSelectedUniqueTrace(selectedUniqueTraceElement);
        }
        return riSerialData;
    }

    getSerialsForCurSelectedUniqueTrace(selectedUniqueTraceElement) {
        let transList: any = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        let key: any = this.getUniqueKeyOfTraceableElement(selectedUniqueTraceElement);
        transList = transList.filter(item => key == this.getUniqueKeyOfTraceableElement(item) && item.beginningSn);
        return transList;
    }

    getLotQuantity() {
        return this.isFromRiTraceableElementSelectModal() ? this.parentScope.lotQty : this.domain.currentSelectedRI.lotQty;
    }

    isFromRiTraceableElementSelectModal() {
        return this.parentScope && this.parentScope.name == "riTraceableElementSelect";
    }
    
    openRISerialNumberModal() {
        this.RISerialData = [];
        this.loadSerialGrid();
        this.loadItemMaster();
        showModal(this.riSerialNumber.nativeElement);
    }
}

export interface RiSerialNumberRequest {
    parentScope?: any;
    saveEvent?: any;
    confirmModalYesEvent?: any;
    confirmModalNoEvent?: any;
    warningModalOkEvent?: any;

}

