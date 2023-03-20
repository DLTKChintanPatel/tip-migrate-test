import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import angular from "angular";
import lodash from "lodash";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { IpMainDomain } from "../ipMain.domain";
import { IpMainService } from "../ipMain.service";
import { IpMainCommonController } from "../ipMainCommon.controller";
import { IpMainSerialService } from "./ipMainSerial.service";
import $log from 'hlog';
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { getSerialsFromFile } from "src/sm_client/app/utils/fileReadUtils";
import { TipTwoPaneFormComponent } from "../../../common/tipTwoPaneForm/tipTwoPaneForm.component";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";



@Component({
    selector: 'ip-main-serial',
    templateUrl: './ipMainSerial.html'
})
export class IpMainSerialComponent extends IpMainCommonController implements OnInit, AfterViewInit, OnDestroy {
    gridContainer: string;
    ipSerialGenericName: string;
    results: any;
    ipMaintenanceSerialGridConfig: TipGridConfig<any>;
    traceBySerialGridContainer: string;
    gridHelper: GridHelper;
    partNumber: string;
    numberOfSn: string;
    serialPattern: string;
    startSerialNum: string;
    endSerialNum: string;
    traceBySerialGridConfig: TipGridConfig<any>;
    traceBySerialGridData: any;
    assigned: any;
    invalidSerialRangeMessage: string;
    selectedRowIndex: number;
    traceBySerialGridSelectedData: string;
    invalidSerialRange: boolean;
    disOkRemoveSerialBtn: boolean;

    @ViewChild(GridComponent) serialGridComponent: GridComponent;
    @ViewChild(GridComponent) traceBySerialGridComponent: GridComponent;
    @ViewChild(TipTwoPaneFormComponent) twoPanForm: TipTwoPaneFormComponent;


    constructor(private ipMainSerialService: IpMainSerialService,public domain: IpMainDomain, tipSharedService: TipSharedService
        , ipMainService: IpMainService) {

        super('ipMainSerial', ipMainService, domain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.dataService, this.gridContainer, this.ipSerialGenericName,
          this.serialGridComponent.getGridInstance() )
        this.ipMaintenanceSerialGridConfig = this.getSerialGridConfig(this.vari[0]);

        
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }

    onConstructor() {
       
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_MAIN_SERIAL_GRID_CONTAINER;
        this.ipSerialGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_MAIN_SERIAL_GRID_GENERIC_NAME;
        this.results = null;
        this.traceBySerialGridContainer = 'traceBySerialGridContainer';
        this.activate();
     
        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_CANCEL', () => {
            this.cancelChanges();
        });
        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_SAVE', () => {
            this.saveSerials();
        });
       
    }

    activate() {
        super.activate();
    }

    cancelChanges() {
        this.domain.inspectDetails = lodash.cloneDeep(this.domain.origDetails);
        this.domain.recordEdited = false;
    }

    getSerialGridConfig(lang) {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipMainSerialService.getIpMaintenanceSerialColumns(lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
       
        // gridConfig.paginate = false; to do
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

    valChanged() {
        this.domain.recordEdited = true;
    }

    cancelSerialChanges() {
        this.domain.inspectDetails = lodash.cloneDeep(this.domain.origDetails);
    }

    addRemoveSerialNum() {
        if (this.domain.serialNumbers && this.domain.serialNumbers.length > 0) {
            this.domain.inspectDetails.assignedSerialNumbers.sort();
            this.domain.serialNumbers.sort();
            let minLeft = 0;
            let minRight = 1;
            let lrparams = {
                "title":               this.vari[0].ALLOCATED_SN_FROM_WO,
                "itemOneTitle":        this.vari[0].PART_NUMBER,
                "itemOne":             this.domain.inspectDetails.ipRec.partNumber,
                "itemTwoTitle":        this.vari[0].WORK_ORDER,
                "itemTwo":             this.domain.inspectDetails.ipRec.workOrder,
                "leftTitle":           this.vari[0].UNASSIGNED,
                "leftItems":           this.domain.serialNumbers,
                "rightTitle":          this.vari[0].ASSIGNED,
                "rightItems":          this.domain.inspectDetails.assignedSerialNumbers,
                "minLeft":             minLeft,
                "minRight":            minRight,
                "scrapStatusBySerial": this.scrapStatusBySerial
            };
            // openTwoPaneForm(this, lrparams);
            // angular.element("#twoPaneForm").modal("show"); to do
        } else {
            this.createSerialModalOpen();
        }
    }

    createSerialModalOpen() {
        showModal("#traceBySerial");
        this.partNumber = this.domain.inspectDetails.ipRec.partNumber;
        this.numberOfSn = this.domain.inspectDetails.serialList.length;
        this.serialPattern = "";
        this.startSerialNum = "";
        this.endSerialNum = "";
        this.traceBySerialGridConfig = this.getTraceBySerialGridConfig();
        this.traceBySerialGridData = this.domain.inspectDetails.serialList ? this.domain.inspectDetails.serialList : [];
    }

    twoPaneDone() {
        this.domain.recordEdited = true;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.domain.inspectDetails.ipRec.partNumber,
            "serialList":   this.assigned,
        };
        this.dataService.getSerialDispositionFail(params).then(data => {
            if (data.data.serialList && data.data.serialList.length > 0) {
                let warningMessage = this.vari[0].NO_USE_SERIALS;
                warningMessage = warningMessage.replace("%1%", data.data.serialList);
                this.tipSharedService.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.cancelSerialChanges();
            } else {
                this.domain.inspectDetails.serialList = this.domain.inspectDetails.assignedSerialNumbers.map(serial => {
                    return {
                        "serialNum": serial,
                        "quantity":  1
                    };
                });
                this.domain.inspectDetails.ipRec.lotQty = this.domain.inspectDetails.assigned.length;
                this.saveSerials();
            }
        });
    }

    getTraceBySerialGridConfig() {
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
                this.traceBySerialGridSelectedData = this.traceBySerialGridData[0].serialNum;
            }
        };
        gridConfig.onEditingStart = (e) => {
            let currentRow = e.component.getRowIndexByKey(e.key);
            if (this.selectedRowIndex !== currentRow) {
                e.component.selectRows(e.key, false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                e.component.saveEditData();
                this.selectedRowIndex =  e.component.getRowIndexByKey(e.selectedRowsData[0]);
                this.traceBySerialGridSelectedData = e.selectedRowsData[0].serialNum;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    generateSerialNums() {
        // this.traceBySerialGridData = [];
        let serialsList = lodash.cloneDeep(this.traceBySerialGridData);
        let params = {
            "serialPattern":  this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial":   this.endSerialNum,
            "quantity":       0//this.domain.inspectDetails.ipRec.lotQty
        };
        this.dataService.getSerialNumberRange(params).then(data => {
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';
            if (data.data.message) {
                this.invalidSerialRange = true;
                switch (data.data.messageCode) {
                    case 1: {
                        let msg = this.getVariMessage("SN_END_MATCH_EXPECTED");
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.data.messageText);
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.data.message + " " + data.data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.data.message) + " " + data.data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                }
            } else {
                let serialNum = '';
                for (let i = 0; i < data.data.serialNumbers.length; i++) {
                    serialNum = data.data.serialNumbers[i];
                    let serialNumObj = {
                        "serialNum": serialNum
                    };
                    serialsList.push(serialNumObj);
                }
                this.traceBySerialGridData = lodash.cloneDeep(serialsList);
                this.numberOfSn = this.traceBySerialGridData.length;
            }
        });
    }

    removeSerialNum() {
        if (this.traceBySerialGridSelectedData) {
            for (var i = 0; i < this.traceBySerialGridData.length; i++) {
                if (this.traceBySerialGridData[i].serialNum === this.traceBySerialGridSelectedData) {
                    this.traceBySerialGridData.splice(i, 1);
                }
            }

            this.traceBySerialGridComponent.getGridInstance().refresh();
        
        } else {
            this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage("PLEASE_SELECT_THE_SERIAL_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    addSerialsFromFile () {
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
                this.dataService.validateSerialNumbers(params).then(data => {
                    if (data.data.message) {
                        this.invalidSerialRange = true;
                        this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                        if (data.data.message == 'SERIAL_IS_TOO_LONG') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                        } else if (data.data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.data.errorPattern);
                        }
                    } else {
                        for (let serial of data.data.serialNumbers) {
                            this.traceBySerialGridData.push({
                                "serialNum": serial
                            });
                        }
                        this.numberOfSn = this.traceBySerialGridData.length;
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    validateTraceBySerial() {
        if (this.traceBySerialGridData.length < this.domain.inspectDetails.ipRec.lotQty) {
            this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage("SERIAL_NUMS_LESS_THAN_LOT"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.setSerialNumbersForCreateIP();
                } else {
                    this.cancelChanges();
                }
            });
        } else if (this.traceBySerialGridData.length > this.domain.inspectDetails.ipRec.lotQty) {
            this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage("SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY"), this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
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

    traceBySerialOk() {
        showModal("#traceBySerial");
        this.validateTraceBySerial();
    }

    setSerialNumbersForCreateIP() {
        if (this.traceBySerialGridData && this.traceBySerialGridData.length > 0) {
            this.domain.inspectDetails.serialList = this.traceBySerialGridData.map(serial => {
                return {
                    "serialNum": serial.serialNum,
                    "quantity":  1
                };
            });
            this.saveSerials();
        }
    }

    saveSerials() {
        this.domain.inspectDetails.ipRec.orderDate = dateToFrmtDate(this.domain.inspectDetails.ipRec.orderDate);
        this.domain.inspectDetails.ipRec.dueDate = dateToFrmtDate(this.domain.inspectDetails.ipRec.dueDate);
        this.domain.inspectDetails.ipRec.dateInsp = dateToFrmtDate(this.domain.inspectDetails.ipRec.dateInsp);
        this.domain.inspectDetails.ipRec.dateCompleted = dateToFrmtDate(this.domain.inspectDetails.ipRec.dateCompleted);

        let params = {
            "ipRec":              this.domain.inspectDetails.ipRec,
            "processCodeList":    this.domain.inspectDetails.processCodeRel ? this.domain.inspectDetails.processCodeRel.map(obj => obj.processCode) : null,
            "serialList":         this.domain.inspectDetails.serialList,
            "isFromIpMainSerial": 'T'
        };
        this.ipMainSerialService.saveIpIdent(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.inspectDetails = data;
                // lodash.cloneDeep(this.domain.inspectDetails, this.domain.origDetails); // to do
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

    clearTraceBySerialFields() {
        this.serialPattern = "";
        this.startSerialNum = "";
        this.endSerialNum = "";
    }


}