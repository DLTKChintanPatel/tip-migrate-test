// LINT_TAG CDC3F6CCFDFE917A8F85CAF61EB1878701E5B6A72F669BEB213CEA2CC07BBA18
'use strict';
import $log from 'hlog';
import { getGridInstance } from '../../../grid/grid.controller';
import { OnInit, OnDestroy, Component, AfterViewInit, ViewChild } from '@angular/core';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { IpSkipLotDomain } from '../ipSkipLot.domain';
import { IpSkipLotService } from '../ipSkipLot.service';
import { IpSkipLotFormViewService } from './ipSkipLotFormView.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import lodash from 'lodash';
import { IpSkipLotSaveUpdateRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ipSkipLotSaveUpdateRequestResponseDTO.model';
import { IpSkipLotAuditTrailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSkipLotAuditTrailRequestDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { IpSkipLotListService } from '../ipSkipLotList/ipSkipLotList.service';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { IpSkipLotCommonController } from '../ipSkipLotCommon.controller';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from '../../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from '../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { IpSkipLotAudit } from 'src/sm_client/app/common/dataservice/domain/ipSkipLotAudit.model';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { IpSkipLot } from 'src/sm_client/app/common/dataservice/domain/ipSkipLot.model';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';

@Component({
    selector: 'ip-skip-lot-form-view',
    templateUrl: './ipSkipLotFormView.html'
})
export class IpSkipLotFormView extends IpSkipLotCommonController implements OnInit, OnDestroy, AfterViewInit {
    ipSkipLotFormViewService: IpSkipLotFormViewService;
    domain: IpSkipLotDomain;
    messageDialogBoxService: MessageDialogBoxService;
    ipSkipLotAuditTrailListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    ipSkipLotAuditTrailListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    record: IpSkipLot;
    partNumberMRUValues: any;
    ipSkipLotAuditTrailListGridData: any[];
    ipSkipLotFormViewGridHelper: GridHelper;
    ipSkipLotAuditTrailListGridConfig: TipGridConfig<IpSkipLotAudit>;
    partNumberFindFormComponent= new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    operationFindFormComponent= new LazyLoadedChildHelper<OperationFindFormComponent>();
    partGroupFindFormComponent= new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    auditTrailGridDataSource: TipGridDataSource<any>;
    operationFindFormParams: {};
    /* this.operationFindFormParams = {
        "appliesTo":                ["APPLIES_TO_NC"],
        "unsetAll":                 true,
        "useFactoryToOperation":    this.ncType.useFactoryToOperation,
        "filterOpcodeFindForm":     this.ncType.filterOpcodeFindForm,
        "factory":                  this.ncRecord.ncFactoryCode,
        "workOrder":                 this.ncRecord.workOrder
    }; */
    
    @ViewChild(GridComponent) ipSkipLotGridComponent: GridComponent;

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(e);
    }

    @ViewChild(OperationFindFormComponent) set operationFindFormInit(e: OperationFindFormComponent) {
        this.operationFindFormComponent.componentSetter(e);
    }

    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormInit(e: PartGroupFindFormComponent) {
        this.partGroupFindFormComponent.componentSetter(e);
    }

    constructor(ipSkipLotFormViewService: IpSkipLotFormViewService, ipSkipLotDomain: IpSkipLotDomain,
        tipSharedService: TipSharedService, private ipSkipLotService: IpSkipLotService, private ipSkipLotListService: IpSkipLotListService) {
        super("ipSkipLotFormView", ipSkipLotDomain, tipSharedService);
        this.ipSkipLotFormViewService = ipSkipLotFormViewService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = ipSkipLotDomain;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");

        this.ipSkipLotAuditTrailListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_SKIP_LOT_AUDIT_TRAIL_LIST_GRID_CONTAINER;
        this.ipSkipLotAuditTrailListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_SKIP_LOT_AUDIT_TRAIL_LIST_GENERIC_NAME;

        this.record = {};
    }
    ngOnInit(): void {
        super.onInit();
        if (this.domain.newRecord) {
            this.createNewIpSkipLotRecord();
        }

        if (!this.domain.newRecord && this.domain.currentSelectedRecord) {
            this.record = lodash.cloneDeep(this.formatRecordToView(this.domain.currentSelectedRecord));
        }

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', (event: any) => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', (event: any) => {
            this.createNewIpSkipLotRecord();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_CHANGES', (event: any) => {
            if(this.domain.currentSelectedRecord) {
                this.record = lodash.cloneDeep(this.formatRecordToView(this.domain.currentSelectedRecord));
            } else {
                this.record = {};
            }
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', (event: any) => {
            this.record = lodash.cloneDeep(this.formatRecordToView(this.domain.currentSelectedRecord));
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.ipSkipLotGridComponent = this.ipSkipLotGridComponent;
        this.ipSkipLotFormViewGridHelper = new GridHelper(this.dataService, this.ipSkipLotAuditTrailListGridContainer, this.ipSkipLotAuditTrailListGenericName, this.ipSkipLotGridComponent.getGridInstance());
    }

    createNewIpSkipLotRecord() {
        this.record = {
            "qualLotsReq":  1,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };

        let nullableFields = [ "partNumber", "operationCode", "partRevision", "partGroup", "lotsSkipped", "qualLotsCompl", "currentSkipped", "lastInspection", "overrideDays", "lastSkipDate", "revision", "dateModified", "whoModified" ];

        nullableFields.forEach(fieldName => {
            this.record[fieldName] = null;
        });
    }

    saveData() {
        let recordToSave = this.formatRecordToSave(this.record);
        if (this.validateIpSkipLot(recordToSave)) {
            this.saveUpdateIpSkipLotRecord(recordToSave);
        }
    }

    validateIpSkipLot(record: IpSkipLot): boolean {
        let valid = true;
        let message = '';

        if (record) {
            if ((isNullOrEmpty(record.partNumber) || isNullOrEmpty(record.operationCode)) && isNullOrEmpty(record.partGroup)) {
                message = this.getVariMessage('YOU_MUST_ENTER_PART_NUMBER_PART_REVISION_OPERATION_OR_PART_GROUP_TO_CONTINUE');
                valid = false;
            } else if (isNullOrUndefined(record.lotsSkipped)) {
                message = this.getVariMessage('PLEASE_ENTER_A_VALID_SKIP_FREQUENCY_BEFORE_CONTINUING');
                valid = false;
            }
        }

        if (!valid) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        return valid;
    }

    saveUpdateIpSkipLotRecord(record: IpSkipLot) {
        if (this.domain.newRecord && record.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', record.partNumber);
        }

        let params: IpSkipLotSaveUpdateRequestResponseDTO = {
            "newRecord":       this.domain.newRecord,
            "ipSkipLotRecord": record ? record : {},
            "businessUnit":    this.userData.businessUnit
        };

        this.ipSkipLotService.saveOrUpdateIpSkipLot(params)
            .subscribe(data => {
            if (data.message) {
                let message = data.message;
                if (message == 'CAN_NOT_CREATE_SKIP_LOT_RECORD_IN_LBU_USING_PART_GROUP_FROM_MBU' || message == 'DUPLICATE_PART_GROUP') {
                    this.focusInputFieldAfterShowingWarning(message, 'skipLotPartGroup');
                } else if (message == 'CAN_NOT_CREATE_SKIP_LOT_RECORD_IN_LBU_USING_PART_NUMBER_FROM_MBU' || message == 'DUPLICATE_PART_NUMBER_OPERATION_CODE') {
                    this.focusInputFieldAfterShowingWarning(message, 'skipLotPartNumber');
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.domain.currentSelectedRecord = data.ipSkipLotRecord;
                let index = this.domain.originalGridData.findIndex(item => item.ipSkipLotPk == this.domain.currentSelectedRecord.ipSkipLotPk);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.gridVisibleItems.findIndex(item => item.ipSkipLotPk == this.domain.currentSelectedRecord.ipSkipLotPk);
                if (index != -1) {
                    this.domain.gridVisibleItems[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.gridVisibleItems.push(this.domain.currentSelectedRecord);
                }

                this.domain.saveCancel();
                this.record = lodash.cloneDeep(this.formatRecordToView(this.domain.currentSelectedRecord));
            }
        });
    }

    openPartNumberFindForm() {
        if(this.domain.newRecord) {
            this.partNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
        }
    }

    partNumberFindFormGridClickOK(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0].partNumber) {
            this.clearPartGroup();
            this.record.partNumber = rowData[0].partNumber;
            if (this.domain.ipGlobalSetup.ignorePartRev !== "T") {
                this.record.partRevision = rowData[0].partRevision;
            }
        }
    }

    openOperationFindForm() {
        this.operationFindFormParams = {
            "appliesTo":                [],
            "unsetAll":                 true/* ,
            "useFactoryToOperation":    this.ncType.useFactoryToOperation,
            "filterOpcodeFindForm":     this.ncType.filterOpcodeFindForm,
            "factory":                  this.ncRecord.ncFactoryCode,
            "workOrder":                 this.ncRecord.workOrder */
        };
        if(this.domain.newRecord) {
            this.operationFindFormComponent.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    selectOperationFind(selectRow: OperationFindFormEvent) {
        if (selectRow && selectRow.length > 0) {
            this.clearPartGroup();
            this.record.operationCode = selectRow[0].operationCode;
        }
    }

    openPartGroupFindForm() {
        if(this.domain.newRecord) {
            this.partGroupFindFormComponent.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    partGroupFindFormGridClickOK(selectedRow: PartGroupFindFormEvent) {
        if (selectedRow && selectedRow[0].partGroup) {
            this.partGroupChanged();
            this.record.partGroup = selectedRow[0].partGroup;
        }
    }

    clearPartGroup() {
        this.record.partGroup = "";
        this.domain.recordIsEdited();
    }

    partGroupChanged() {
        this.record.partNumber = "";
        this.record.operationCode = "";
        this.record.partRevision = "";
        this.domain.recordIsEdited();
    }

    focusInputFieldAfterShowingWarning(message, focusId) {
        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK)
            .subscribe(resp => {
            if (focusId) {
                $('#' + focusId).focus();
            }
        });
    }

    openAuditTrailModal() {
        this.ipSkipLotAuditTrailListGridData = [];
        showModal('#ipSkipLotAuditTrailModal');

        let params: IpSkipLotAuditTrailRequestDTO = {
            "ipSkipLotPk":  this.domain.currentSelectedRecord.ipSkipLotPk,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.ipSkipLotFormViewService.getIpSkipLotAuditTrail(params)
            .subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ipSkipLotAuditTrailListGridConfig = this.getIpSkipLotAuditTrailGridConfig();
                if (data.ipSkipLotAuditTrailList) {
                    this.ipSkipLotAuditTrailListGridData = data.ipSkipLotAuditTrailList;
                }

                let ipSkipLotGridComponent = getGridInstance(this.ipSkipLotAuditTrailListGridContainer);
                ipSkipLotGridComponent.refresh();
            }
        });
    }

    getIpSkipLotAuditTrailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<any>(this.ipSkipLotAuditTrailListGridContainer);
        gridConfig.columns = this.ipSkipLotListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true,
            "fileName": "DataFile",
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            this.auditTrailGridDataSource.storeState(e.component, this.domain.setAuditTrailGridState.bind(this.domain));
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedAuditTrailRecord = e.selectedRowsData[0];
                this.domain.currentAuditTrailRecordIndex = this.domain.getCurrentGridResults().indexOf(e.selectedRowsData[0]);
                // this.record = e.selectedRowsData[0]; // ask before doing
            }
        };

        gridConfig.stateStoring = this.ipSkipLotFormViewGridHelper.initGridStateStoring(this.domain.getAuditTrailGridState());
        gridConfig.toolbar = this.ipSkipLotFormViewGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
    disableAuditTrail(): boolean {
        return isNullOrEmpty(this.domain.currentSelectedRecord) || !this.domain.currentSelectedRecord.ipSkipLotPk;
    }

    populatePartRevision(): void {
        if (this.domain.ipGlobalSetup.ignorePartRev !== "T" && !isNullOrEmpty(this.record.partNumber)) {
            let params: ItemMasterRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "partNumber":   this.record.partNumber.toUpperCase()
            };
            this.ipSkipLotFormViewService.getItemMaster(params)
            .subscribe(data => {
                $log.info('partValidateAndData: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.record.partRevision = data.itemMaster.partRevision;
                }
            });
        }
    }

    formatRecordToView(record: IpSkipLot): IpSkipLot {
        if (record) {
            let dateFields = [ 'lastSkipDate', 'lastInspection', 'dateModified' ];

            dateFields.forEach(fieldName => {
                record[fieldName] = frmtDateToDate(record[fieldName]);
            });
        }

        return record;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
}
