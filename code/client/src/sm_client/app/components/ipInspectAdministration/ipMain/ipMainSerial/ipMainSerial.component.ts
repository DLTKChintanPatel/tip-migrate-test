import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import lodash from "lodash";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { IpMainDomain, SerialListType } from "../ipMain.domain";
import { IpMainService } from "../ipMain.service";
import { IpMainCommonController } from "../ipMainCommon.controller";
import { IpMainSerialService } from "./ipMainSerial.service";
import $log from 'hlog';
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { getSerialsFromFile } from "src/sm_client/app/utils/fileReadUtils";
import { TipTwoPaneFormComponent, TipTwoPaneFormParamType } from "src/sm_client/app/components/common/tipTwoPaneForm/tipTwoPaneForm.component";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { SerialDTO } from "src/sm_client/app/common/dataservice/dto/serialDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { SerialDispositionRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialDispositionRequestDTO.model";
import { IPInspectionResponseDTO } from "src/sm_client/app/common/dataservice/dto/iPInspectionResponseDTO.model";
import { IPInspectRecord } from "src/sm_client/app/common/dataservice/dto/iPInspectRecord.model";
import { SerialNumberRangeRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model";
import { TraceableElementDTO } from "src/sm_client/app/common/dataservice/dto/traceableElementDTO.model";
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'ip-main-serial',
    templateUrl: './ipMainSerial.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipInfoDrilldownComponent,
        TipTwoPaneFormComponent,
        TipAttributeDirectivesModule
    ],
})
export class IpMainSerialComponent extends IpMainCommonController implements OnInit, AfterViewInit, OnDestroy {
    gridContainer: string;
    ipSerialGenericName: string;
    ipMaintenanceSerialGridConfig: TipGridConfig<SerialDTO>;
    traceBySerialGridContainer: string;
    gridHelper: GridHelper;
    partNumber: string;
    numberOfSn: number;
    serialPattern: string;
    startSerialNum: string;
    endSerialNum: string;
    traceBySerialGridConfig: TipGridConfig<SerialDTO>;
    traceBySerialGridData: SerialListType;
    assigned: string[];
    invalidSerialRangeMessage: string;
    selectedRowIndex: number;
    traceBySerialGridSelectedData: SerialDTO;
    invalidSerialRange: boolean;
    disOkRemoveSerialBtn: boolean;
    skipNextSelectionChanged: boolean;

    @ViewChild(GridComponent) serialGridComponent: GridComponent;
    @ViewChild(GridComponent) traceBySerialGridComponent: GridComponent;
    @ViewChild(TipTwoPaneFormComponent) twoPanForm: TipTwoPaneFormComponent;

    constructor(private ipMainSerialService: IpMainSerialService,public domain: IpMainDomain, tipSharedService: TipSharedService
        , ipMainService: IpMainService, router: Router) {

        super('ipMainSerial', ipMainService, domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.ipSerialGenericName,
          this.serialGridComponent.getGridInstance() )
        this.ipMaintenanceSerialGridConfig = this.getSerialGridConfig();

    }
    ngOnDestroy(): void {
       super.onDestroy();
    }

    onConstructor(): void {

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_MAIN_SERIAL_GRID_CONTAINER;
        this.ipSerialGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_MAIN_SERIAL_GRID_GENERIC_NAME;

        this.traceBySerialGridContainer = 'traceBySerialGridContainer';
        this.activate();

        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_CANCEL', () => {
            this.cancelChanges();
        });
        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_SAVE', () => {
            this.saveSerials();
        });

    }

    activate(): void {
        super.activate();
    }

    cancelChanges(): void {
        this.domain.inspectDetails = lodash.cloneDeep(this.domain.origDetails);
        this.domain.recordEdited = false;
    }

    getSerialGridConfig(): TipGridConfig<SerialDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipMainSerialService.getIpMaintenanceSerialColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var dataGrid = this.serialGridComponent.getGridInstance();
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                if (e.component.getSelectedRowsData()[0]) {
                    e.component.selectRowsByIndexes([0]);
                }
            } else {
                //e.component.selectRowsByIndexes(e.component.getRowIndexByKey(lastSelectedRow));
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.key) {
                //self.domain.ipSelectRow = e.key;
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    valChanged(): void {
        this.domain.recordEdited = true;
    }

    cancelSerialChanges(): void {
        this.domain.inspectDetails = lodash.cloneDeep(this.domain.origDetails);
    }

    addRemoveSerialNum(): void {
        if (this.domain.serialNumbers && this.domain.serialNumbers.length > 0) {
            if (this.domain.inspectDetails.assignedSerialNumbers && this.domain.inspectDetails.assignedSerialNumbers.length > 0) {
                this.domain.inspectDetails.assignedSerialNumbers.sort();
            };
            this.domain.serialNumbers.sort();
            let minLeft = 0;
            let minRight = 1;
            let lrparams: TipTwoPaneFormParamType = {
                "title":               this.vari[0].ALLOCATED_SN_FROM_WO,
                "itemOneTitle":        this.vari[0].PART_NUMBER,
                "itemOne":             this.domain.inspectDetails.ipRec.partNumber,
                "itemTwoTitle":        this.vari[0].WORK_ORDER,
                "itemTwo":             this.domain.inspectDetails.ipRec.workOrder,
                "leftTitle":           this.vari[0].UNASSIGNED,
                "leftItems":           this.domain.serialNumbers,
                "rightTitle":          this.vari[0].ASSIGNED,
                "rightItems":          this.domain.inspectDetails.assignedSerialNumbers ? this.domain.inspectDetails.assignedSerialNumbers : [],
                "minLeft":             minLeft,
                "minRight":            minRight,
                "scrapStatusBySerial": this.scrapStatusBySerial
            };
            this.twoPanForm.openTwoPaneForm(lrparams);
        } else {
            this.createSerialModalOpen();
        }
    }

    createSerialModalOpen(): void {
        showModal("#traceBySerial");
        this.partNumber = this.domain.inspectDetails.ipRec.partNumber;
        this.numberOfSn = this.domain.inspectDetails.serialList.length;
        this.disOkRemoveSerialBtn = this.numberOfSn == 0;
        this.serialPattern = "";
        this.startSerialNum = "";
        this.endSerialNum = "";
        this.traceBySerialGridConfig = this.getTraceBySerialGridConfig();
        this.traceBySerialGridData = this.domain.inspectDetails.serialList ? this.domain.inspectDetails.serialList : [];
    }

    twoPaneDone(): void {
        this.domain.recordEdited = true;
        let params: SerialDispositionRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.domain.inspectDetails.ipRec.partNumber,
            "serialList":   this.assigned,
        };
        this.ipMainSerialService.getSerialDispositionFail(params).subscribe(data => {
            if (data.serialList && data.serialList.length > 0) {
                let warningMessage = this.vari[0].NO_USE_SERIALS;
                warningMessage = warningMessage.replace("%1%", data.serialList);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.cancelSerialChanges();
            } else {
                this.domain.inspectDetails.serialList = (this.domain.inspectDetails.assignedSerialNumbers.map(serial => {
                    return {
                        "serialNum": serial,
                        "quantity":  1
                    };
                })) ;
                this.domain.inspectDetails.ipRec.lotQty = this.domain.inspectDetails.assigned.length;
                this.saveSerials();
            }
        });
    }

    getTraceBySerialGridConfig(): TipGridConfig<SerialDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceBySerialGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipMainSerialService.getSerialColumn(this.vari[0]);
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.height = 350;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.traceBySerialGridData.length > 0) {
                this.selectedRowIndex = 0;
                e.component.selectRowsByIndexes([this.selectedRowIndex]);
                this.traceBySerialGridSelectedData = this.traceBySerialGridData[0].serialNum as SerialDTO;
            }
        };
        gridConfig.onEditingStart = (e) => {
            let currentRow = e.component.getRowIndexByKey(e.key);
            if (this.selectedRowIndex !== currentRow) {
                e.component.selectRows(e.key, false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // Skip if we're handling selection manually (from keyboard or click)
            if (this.skipNextSelectionChanged) {
                this.skipNextSelectionChanged = false;
                return;
            }
            if (e.selectedRowsData.length > 0) {
                e.component.saveEditData();
                this.selectedRowIndex =  e.component.getRowIndexByKey(e.selectedRowKeys[0]);
                this.traceBySerialGridSelectedData = e.selectedRowsData[0].serialNum;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.rowIndex >= 0 && e.data) {
                // Set flag to skip onSelectionChanged event
                this.skipNextSelectionChanged = true;
                e.component.selectRowsByIndexes([e.rowIndex]);
                // Directly update selection state to ensure consistency
                this.selectedRowIndex = e.rowIndex;
                this.traceBySerialGridSelectedData = e.data.serialNum as SerialDTO;
            }
        };
        gridConfig.onKeyDown = (e) => {
            if (e.event.key === 'ArrowDown' || e.event.key === 'ArrowUp') {
                setTimeout(() => {
                    const focusedRowIndex = e.component.option('focusedRowIndex');
                    if (focusedRowIndex !== undefined && focusedRowIndex >= 0) {
                        // Set flag to skip onSelectionChanged event
                        this.skipNextSelectionChanged = true;
                        e.component.selectRowsByIndexes([focusedRowIndex]);
                        // Directly update selection state using the actual grid data
                        this.selectedRowIndex = focusedRowIndex;
                        // Get data directly from the grid's data source
                        const rowData = this.traceBySerialGridData[focusedRowIndex];
                        if (rowData) {
                            this.traceBySerialGridSelectedData = rowData.serialNum as SerialDTO;
                        }
                    }
                }, 0);
            }
        };
        return gridConfig;
    }

    generateSerialNums(): void {
        // this.traceBySerialGridData = [];
        let serialsList = lodash.cloneDeep(this.traceBySerialGridData);
        let params: SerialNumberRangeRequestDTO = {
            "serialPattern":  this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial":   this.endSerialNum,
            "quantity":       0//this.domain.inspectDetails.ipRec.lotQty
        };
        this.ipMainSerialService.getSerialNumberRange(params).subscribe(data => {
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';
            if (data.message) {
                this.invalidSerialRange = true;
                switch (data.messageCode) {
                    case 1: {
                        let msg = this.getVariMessage("SN_END_MATCH_EXPECTED");
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.messageText);
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.message + " " + data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message) + " " + data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                }
            } else {
                let originalSerialGridData: TraceableElementDTO[] = this.traceBySerialGridData.map(item => ({serialNumber: item.serialNum}));
                this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
                let serialNum = '';
                for (let i = 0; i < data.serialNumbers.length; i++) {
                    serialNum = data.serialNumbers[i];
                    let serialNumObj = {
                        "serialNum": serialNum
                    };
                    serialsList.push(serialNumObj);
                }
                this.traceBySerialGridData = lodash.cloneDeep(serialsList);
                this.numberOfSn = this.traceBySerialGridData.length;
                this.disOkRemoveSerialBtn = this.numberOfSn == 0;
            }
        });
    }

    removeSerialNum(): void {
        if (this.traceBySerialGridSelectedData) {
            for (var i = 0; i < this.traceBySerialGridData.length; i++) {
                if (this.traceBySerialGridData[i].serialNum === this.traceBySerialGridSelectedData) {
                    this.traceBySerialGridData.splice(i, 1);
                }
            }
            this.numberOfSn = this.traceBySerialGridData.length;
            this.disOkRemoveSerialBtn = this.numberOfSn == 0;
            this.traceBySerialGridComponent.getGridInstance().refresh();

        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SELECT_THE_SERIAL_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    addSerialsFromFile (): void {
        this.invalidSerialRange = false;
        getSerialsFromFile().then((serials: string[]) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.traceBySerialGridData.map(item => item.serialNum),
                    "serialPattern":         this.serialPattern,
                    "quantity":              -1, // this.domain.inspectDetails.ipRec.lotQty,
                    "moduleType":            'IP',
                    "businessUnit":          this.userData.businessUnit
                };
                this.ipMainSerialService.validateSerialNumbers(params).subscribe(data => {
                    if (data.message) {
                        this.invalidSerialRange = true;
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                        if (data.message == 'SERIAL_IS_TOO_LONG') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                        } else if (data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.errorPattern);
                        }
                    } else {
                        let originalSerialGridData: TraceableElementDTO[] = this.traceBySerialGridData.map(item => ({serialNumber: item.serialNum}));
                        this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
                        for (let serial of data.serialNumbers) {
                            this.traceBySerialGridData.push({
                                "serialNum": serial
                            });
                        }
                        this.numberOfSn = this.traceBySerialGridData.length;
                        this.disOkRemoveSerialBtn = this.numberOfSn == 0;
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    validateTraceBySerial(): void {
        if (this.traceBySerialGridData.length < this.domain.inspectDetails.ipRec.lotQty) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SERIAL_NUMS_LESS_THAN_LOT"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.setSerialNumbersForCreateIP();
                } else {
                    this.cancelChanges();
                }
            });
        } else if (this.traceBySerialGridData.length > this.domain.inspectDetails.ipRec.lotQty) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY"), this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                   showModal("#traceBySerial");
                } else {
                    this.cancelChanges();
                }
            });
        } else {
            this.setSerialNumbersForCreateIP();
        }
    }

    traceBySerialOk(): void {
        hideModal("#traceBySerial");
        this.validateTraceBySerial();
    }

    setSerialNumbersForCreateIP(): void {
        this.domain.inspectDetails.serialList = this.traceBySerialGridData.map(serial => {
            return {
                "serialNum": serial.serialNum,
                "quantity":  1
            };
        });
        this.saveSerials();
    }

    saveSerials(): void {
        this.domain.inspectDetails.ipRec.orderDate = dateToFrmtDate(this.domain.inspectDetails.ipRec.orderDate);
        this.domain.inspectDetails.ipRec.dueDate = dateToFrmtDate(this.domain.inspectDetails.ipRec.dueDate);
        this.domain.inspectDetails.ipRec.dateInsp = dateToFrmtDate(this.domain.inspectDetails.ipRec.dateInsp);
        this.domain.inspectDetails.ipRec.dateCompleted = dateToFrmtDate(this.domain.inspectDetails.ipRec.dateCompleted);

        let params: IPInspectionResponseDTO = {
            "ipRec":              this.domain.inspectDetails.ipRec as IPInspectRecord,
            "processCodeList":    this.domain.inspectDetails.processCodeRel ? this.domain.inspectDetails.processCodeRel.map(obj => obj.processCode) : null,
            "serialList":         this.domain.inspectDetails.serialList as SerialDTO[],
            "isFromIpMainSerial": 'T'
        };
        this.ipMainSerialService.saveIpIdent(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.inspectDetails = data;
                this.domain.origDetails = lodash.cloneDeep(this.domain.inspectDetails)
                this.domain.recordEdited = false;
                this.domain.inspectDetails.assignedSerialNumbers = this.domain.inspectDetails.serialList.map(serial => {
                    if (serial.mrpStatus == "0") {
                        return serial;
                    }
                });
                this.domain.recordEdited = false;
            }
        });
    }

    clearTraceBySerialFields(): void {
        this.serialPattern = "";
        this.startSerialNum = "";
        this.endSerialNum = "";
    }

    isReadOnly(): boolean {
        return this.domain.inspectDetails.ipRec.rStatus == 'I';
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }


export { IpMainSerialComponent as IpMainSerial };
