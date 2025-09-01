// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
import * as lodash from 'lodash';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmAssociatedPartNumbersService } from './dmAssociatedPartNumbers.service';
import { DmProcessService } from '../../dmProcess.service';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { DmItemDTO } from 'src/sm_client/app/common/dataservice/dto/DmItemDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DmProcessCommonController } from '../../dmProcessCommon.controller';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmptyString, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { GDmItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmItemMasterRequestDTO.model';
import { GDmItemMasterRel } from 'src/sm_client/app/common/dataservice/domain/gDmItemMasterRel.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { SupplierPartNumberRelDTO } from 'src/sm_client/app/common/dataservice/dto/supplierPartNumberRelDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GDmVendorRel } from 'src/sm_client/app/common/dataservice/domain/gDmVendorRel.model';
import { GDmVendorRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
    selector: 'dm-associated-part-numbers',
    templateUrl: './dmAssociatedPartNumbers.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})
export class DmAssociatedPartNumbers extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<DmItemDTO, DmProcessDomain, DmAssociatedPartNumbersService> {

    domain: DmProcessDomain;
    relationService: DmAssociatedPartNumbersService;
    selectedRelationIndex: number;
    selectedRelation: DmItemDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: DmItemDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<DmItemDTO>;
    gridContainer: string = "dmAssociatedPartNumbers";
    gridContainerGenericName: string;
    modifiedList: DmItemDTO[] = [];
    selectedRelationOriginalData: DmItemDTO;
    todayDate: Date;
    stateName: string;
    supplierPartNumberGridContainer: string ;
    supplierPartNumberGridData: SupplierPartNumberRelDTO[];
    supplierPartNumberGridConfig: TipGridConfig<SupplierPartNumberRelDTO>;
    @ViewChild('supplierPartNumberGrid') supplierPartNumberGrid: GridComponent;
    @ViewChild("dmAssociatedPartNumbersGrid") dataGrid: GridComponent;
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set supplierFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    isDeletingAssociatedPN: boolean = false;

    constructor(relationService: DmAssociatedPartNumbersService, dmProcessDomain: DmProcessDomain, dmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, private router: Router) {
        super("dmAssociatedPartNumbers", dmProcessDomain, tipSharedService, dmProcessService, notificationService);
        this.relationService = relationService;
        this.domain = dmProcessDomain;
        this.todayDate = new Date();
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.setEditingAccess();
        this.supplierPartNumberGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_EVALUATION_SUPPLIER_PART_NUMBER_GRID_CONTAINER

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED", () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
        });

        super.recordLockCheck();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' && this.domain.dmData &&
            this.domain.dmData.dmRecord && this.checkStatus() && this.domain.screenViewOnly == false &&  this.hasTypeEditAccess()) {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    checkStatus(){
        return !(this.domain.dmData.dmRecord.dmStatus === "WA" || this.domain.dmData.dmRecord.dmStatus === "OBS" || this.domain.dmData.dmRecord.dmStatus === "VD");
    }

    loadGridData(): void {
        this.gridConfig = this.getGridConfig();
        this.gridData = lodash.cloneDeep(this.relationService.getRelationRecordList());
    }

    getGridConfig(): TipGridConfig<DmItemDTO> {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<DmItemDTO,
            DmProcessDomain, DmAssociatedPartNumbersService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
            }
        };
        return gridConfig;
    }

    getSupplierPartNumberGridConfig(): TipGridConfig<SupplierPartNumberRelDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.supplierPartNumberGridContainer);
        gridConfig.columns = this.relationService.getSupplierPartNumberGridColumns(this.vari[0], this.isDeletingAssociatedPN);
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.onSelectionChanged = ( e ) => {
            if(this.isDeletingAssociatedPN) {
                const deselectedRow = e.currentDeselectedRowKeys[0];
                const selectedRows = e.selectedRowsData;

                if(deselectedRow) {
                    const matchingRows = this.supplierPartNumberGridData
                        .filter(row => row.supplierNumber === deselectedRow.supplierNumber && row.siteCode === deselectedRow.siteCode)
                        .map(row => row.srPartNumberStatusPk);
                    e.component.deselectRows(matchingRows);
                }
                if (selectedRows) {
                    const matchingRowIds = new Set<number>();
                    selectedRows.forEach(selectedRow => {
                        this.supplierPartNumberGridData
                            .filter(row => row.supplierNumber === selectedRow.supplierNumber && row.siteCode === selectedRow.siteCode)
                            .forEach(row => matchingRowIds.add(row.srPartNumberStatusPk));
                    });
                    e.component.selectRows([...matchingRowIds], true);
                }
            }
        };
        return gridConfig;
    }

    openSupplierPartNumberGrid(params: GDmItemMasterRequestDTO): void {
        this.supplierPartNumberGridData = [];
        this.supplierPartNumberGridConfig = this.getSupplierPartNumberGridConfig();
        this.relationService.getSupplierPartNumberRelList(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.supplierPartNumberGridData = data.supplierPartNumberRelList;
                if(this.supplierPartNumberGridData.length > 0) {
                    showModal('#SupplierPartNumberModal');
                } else if(this.isDeletingAssociatedPN) {
                    this.openDeleteRelationConfirmationForNoRelation();
                }
            }
        });
    }

    associateSupplierSiteCodeWithDM(): void {
        if (this.domain.dmData.dmRecord.dmsn > 0) {
            let selectedRows: SupplierPartNumberRelDTO[] = this.supplierPartNumberGrid.getGridInstance().getSelectedRowsData();
            if(this.isDeletingAssociatedPN) {
                this.deleteDmSmPnRelation(selectedRows);
            } else {
                this.createDmSupplierRelation(selectedRows);
            }
        } else {
            this.showWarningMessage("ENTER_VALID_DOCUMENT_NUMBER");
        }
    }

    supplierPartNumberModalClosed(): void {
        if(this.isDeletingAssociatedPN) {
            this.isDeletingAssociatedPN = false;
        }
    }

    createDmSupplierRelation(selectedRows: SupplierPartNumberRelDTO[]): void {
        let dataToSave = [];
        selectedRows.forEach((row) => {
            let gDmVendorRel: GDmVendorRel = {
                "GDmVendorRelPk":   0,
                "dmsn":             this.domain.dmData.dmRecord.dmsn,
                "supplier":         row.supplierNumber,
                "siteCode":         row.siteCode,
                "businessUnit":     this.userData.businessUnit,
                "dmsnBusinessUnit": this.domain.dmData.dmRecord.businessUnit,
                "notification":     'T'
            };
            dataToSave.push(gDmVendorRel);
        });
        if (dataToSave.length > 0) {
            let params: GDmVendorRelRequestDTO = {
                "dmsn":                     this.domain.dmData.dmRecord.dmsn,
                "dmVendorRelList":          lodash.cloneDeep(dataToSave),
                "businessUnit":             this.userData.businessUnit,
                "dmsnBusinessUnit":         this.domain.dmData.dmRecord.businessUnit,
                "ignoreDuplicate":          true,
                "autoAssociateSuppliers":   true
            };
            this.relationService.saveSupplierDMRelRecord(params).subscribe(data => {
                if ((data.message != "RECORD_UPDATE") && (data.message != "RECORD_SAVE") && (data.message != "DEFAULT_MESSAGE")) {
                    this.showWarningMessage(data.message);
                } else {
                    if(data.suppliers && data.suppliers.length > 0) {
                        this.domain.dmData.suppliers = lodash.cloneDeep(data.suppliers);
                    }
                }
            });
        }
    }

    deleteDmSmPnRelation(selectedRows?: SupplierPartNumberRelDTO[]): void {
        if(isNullOrUndefined(selectedRows) || listNullOrEmpty(selectedRows)) {
            //* no SM-DM relation has been selected for removal. remove SM-DM relation only.
            this.deleteRelation();
        } else {
            let params: GDmVendorRelRequestDTO = {
                "dmVendorRelList":  this.getDmSmRelListToDelete(selectedRows)
            };
            this.relationService.deleteSupplierDmRelationRecords(params).subscribe(response => {
                if(response.success) {
                    //* remove SM-DM relation from domain
                    let filteredData = this.domain.dmData.suppliers.filter(supplier => {
                        return !params.dmVendorRelList.some(vendorRel => vendorRel.GDmVendorRelPk == supplier.GDmVendorRelPk)
                    });
                    this.domain.dmData.suppliers = lodash.cloneDeep(filteredData);
                    //* remove PN-DM relation
                    this.deleteRelation();
                } else {
                    this.showWarningMessage(response.message);
                }
            });
        }
    }

    getDmSmRelListToDelete(selectedRows: SupplierPartNumberRelDTO[]): GDmVendorRel[] {
        let filteredData = this.domain.dmData.suppliers.filter(supplier => selectedRows.some(row => row.supplierNumber == supplier.supplier && row.siteCode == supplier.siteCode));
        return filteredData;
    }

    showFindFormEllipsis(data: DmItemDTO): boolean {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    insertMultipleRelation(): void {
        this.selectMultipleRelation = true;
        this.partNumberFindForm.loadComponent().then(element => element.showFindForm(true));
    }
    
    partNumberFindFormClickCancel(): void {
        this.selectMultipleRelation = false;
    }
    
    openPartNumberFindForm(): void {
        this.partNumberFindForm.loadComponent().then(element => element.showFindForm());
        this.selectMultipleRelation = false;
    }

    partNumberFindFormGridClickOK(res: PartNumberFindFormEvent) {
        this.domain.relationDataEdited = true;
        if (!this.selectMultipleRelation) {
            this.showManualPartNumberChangeInGrid(res[0]);
        } else {
            for (var i = 0;i < res.length;i++) {
                let rec: DmItemDTO = {
                    "partNumber":          res[i].partNumber,
                    "partDesc":            res[i].partDesc,
                    "commRefNum":          res[i].commRefNum,
                    "designAuthority":     res[i].designAuthority,
                    "partGroup":           res[i].partGroup,
                    "partCriticalityCode": res[i].partCriticalityCode,
                    "partBuyer":           res[i].partBuyer,
                    "partPlanner":         res[i].partPlanner,
                    "dmsn":                this.domain.dmData.dmRecord.dmsn,
                    "businessUnit":        this.userData.businessUnit,
                    "whoModified":         this.userData.loginId,
                    "dateModified":        dateToFrmtDate(this.todayDate),
                };
                this.gridData.push(rec);
                this.modifiedList.push(rec);
            }

            this.selectedRelationIndex = this.gridData.length - 1;
            this.selectedRelation = this.gridData[this.selectedRelationIndex];
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            this.selectMultipleRelation = false;
        }
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: DmItemDTO = {
            "dmsn":                this.domain.dmData.dmRecord.dmsn,
            "whoModified":         null,
            "dateModified":        null,
            "partNumber":          null,
            "partDesc":            null,
            "designAuthority":     null,
            "partCriticalityCode": null,
            "partGroup":           null,
            "partBuyer":           null,
            "partPlanner":         null,
            "commRefNum":          null,
            "businessUnit":        this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    cancelRelationChanges(): void {
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.gridData = lodash.cloneDeep(this.relationService.getRelationRecordList());
        this.gridConfig = this.getGridConfig();
        this.domain.relationDataEdited = false;
        this.modifiedList = [];
    }

    prepareGItemMasterRequestDTO(warningsAccepted: boolean = false): GDmItemMasterRequestDTO {
        let records = [];
        let nullOrEmptyPNFound = false;
        if(this.isDeletingAssociatedPN) {
            records.push(this.gridData[this.selectedRelationIndex]);
        } else {
            for (var i = 0; i < this.modifiedList.length; i++) {
                let rec: GDmItemMasterRel = {
                    "GDmItemMasterRelPk": this.modifiedList[i].GDmItemMasterRelPk ? this.modifiedList[i].GDmItemMasterRelPk : 0,
                    "dmsn":               this.modifiedList[i].dmsn,
                    "partNumber":         this.modifiedList[i].partNumber,
                    "businessUnit":       this.modifiedList[i].businessUnit,
                };
                if (isNullOrEmptyString(this.modifiedList[i].partNumber)) {
                    nullOrEmptyPNFound = true;
                    break;
                }
                records.push(rec);
            }
            if (nullOrEmptyPNFound) {
                this.showWarningMessage("PART_CERTIFICATION_BLANK_WARN");
                return;
            }
        }
        let params: GDmItemMasterRequestDTO = {
            "dmsn":                 this.domain.dmData.dmRecord.dmsn,
            "businessUnit":         this.userData.businessUnit,
            "dmItemMasterRelList":  records,
            "warningsAccepted":     warningsAccepted,
            "deletingAssociatedPN": this.isDeletingAssociatedPN
        };

        return params;
    }

    saveRelationChanges(warningsAccepted: boolean = false): void {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            let params = this.prepareGItemMasterRequestDTO(warningsAccepted);
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    if (data.message === "INVALID_PART_NUM" && this.domain.dmData && this.domain.dmData.dmType && this.domain.dmData.dmType.pnValidate === 'L') {
                        this.messageDialogBoxService.show(this.getVariMessage("YES_NO_TC_PN"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.saveRelationChanges(true);
                            }
                        });
                    } else {
                        this.showWarningMessage(data.message);
                    }
                } else {
                    this.domain.relationDataEdited = false;
                    this.modifiedList = [];
                    this.domain.dmData.items = lodash.cloneDeep(this.gridData);
                    this.domain.makeDmCopy();
                    this.openSupplierPartNumberGrid(params);
                }
            });
        });
    }

    openDeleteRelationConfirmation(): void {
        this.isDeletingAssociatedPN = true;
        this.openSupplierPartNumberGrid(this.prepareGItemMasterRequestDTO());
    }
    
    openDeleteRelationConfirmationForNoRelation(): void {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        // Use appropriate params
        let params: GDmItemMasterRel = {
            "partNumber":   this.gridData[this.selectedRelationIndex].partNumber,
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (!data.success) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
            this.isDeletingAssociatedPN = false;
        });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
                this.domain.dmData.items = lodash.cloneDeep(this.gridData);
                this.domain.makeDmCopy();
            }
        }
    }

    valueChanged(e: ValueChangedEvent) {
        this.selectedRelation.partNumber = e.value.toUpperCase();
        this.domain.relationDataEdited = true;
        if (this.selectedRelation.partNumber) {
            let params: ItemMasterRequestDTO = {
                "partNumber":                  this.selectedRelation.partNumber ? ( this.selectedRelation.partNumber ).toUpperCase() : this.selectedRelation.partNumber,
                "businessUnit":                this.userData.businessUnit,
                "fetchFlowableCustomElements": false
            };
            this.relationService.getItemMaster(params).subscribe(data =>{
                if (data.itemMaster) {
                    this.showManualPartNumberChangeInGrid(data.itemMaster);
                } else {
                    this.showManualPartNumberChangeInGrid({partNumber: this.selectedRelation.partNumber});
                }
            } );
        } else {
            this.showManualPartNumberChangeInGrid({});
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving =  transitionInfo.goingToState;
                        //added because state reload is used on cancel changes
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.router.navigate([this.navigationService.getRouteForState(this.goingToStateWithoutSaving)]);
                                    }
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("dmprocess") || transitionInfo.goingToState.includes("dmprocess.dmlist")) {
                    this.unlockDocument();
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
        }
        return true;
    }

    showManualPartNumberChangeInGrid( rec: any) {
        this.gridData[this.selectedRelationIndex].partNumber = rec.partNumber;
            this.gridData[this.selectedRelationIndex].partDesc = rec.partDesc;
            this.gridData[this.selectedRelationIndex].designAuthority = rec.designAuthority;
            this.gridData[this.selectedRelationIndex].partGroup = rec.partGroup;
            this.gridData[this.selectedRelationIndex].commRefNum = rec.commRefNum;
            this.gridData[this.selectedRelationIndex].partCriticalityCode = rec.partCriticalityCode;
            this.gridData[this.selectedRelationIndex].partBuyer = rec.partBuyer;
            this.gridData[this.selectedRelationIndex].partPlanner = rec.partPlanner;
            this.gridData[this.selectedRelationIndex].dmsn = this.domain.dmData.dmRecord.dmsn;
            this.gridData[this.selectedRelationIndex].businessUnit = this.userData.businessUnit;
            this.gridData[this.selectedRelationIndex].whoModified = this.userData.loginId;
            this.gridData[this.selectedRelationIndex].dateModified = dateToFrmtDate(this.todayDate);
            let index =  this.modifiedList.findIndex(row => this.selectedRelation.GDmItemMasterRelPk == row.GDmItemMasterRelPk);
            if(index==-1) {
                this.modifiedList.push(this.gridData[this.selectedRelationIndex]);
            } else {
                this.modifiedList[index] = lodash.cloneDeep(this.gridData[this.selectedRelationIndex]);
            }
    }
}
