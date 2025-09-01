// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmAssociatedSuppliersService } from './dmAssociatedSuppliers.service';
import { DmProcessService } from '../../dmProcess.service';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { DmSupplierDTO } from 'src/sm_client/app/common/dataservice/dto/DmSupplierDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmProcessCommonController } from '../../dmProcessCommon.controller';
import { GDmVendorRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelRequestDTO.model';
import { GDmVendorRel } from 'src/sm_client/app/common/dataservice/domain/gDmVendorRel.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { FindSupplierRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findSupplierRequestDTO.model';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';

@Component({
    selector: 'dm-associated-suppliers',
    templateUrl: './dmAssociatedSuppliers.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})
export class DmAssociatedSuppliers extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<DmSupplierDTO, DmProcessDomain, DmAssociatedSuppliersService> {

    domain: DmProcessDomain;
    relationService: DmAssociatedSuppliersService;
    selectedRelationIndex: number;
    selectedRelation: DmSupplierDTO;
    selectedRelationOriginalData: DmSupplierDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: DmSupplierDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<DmSupplierDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    stateName: string;
    @ViewChild("dmAssociatedSuppliersGrid") dataGrid: GridComponent;
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    userData: any;
    angularDataService: AngularDataService;
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }

    constructor(angularDataService: AngularDataService, relationService: DmAssociatedSuppliersService, DmProcessDomain: DmProcessDomain, dmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, private router: Router) {
        super("dmAssociatedSuppliers", DmProcessDomain, tipSharedService, dmProcessService, notificationService);
        this.relationService = relationService;
        this.domain = DmProcessDomain;
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
       
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = "dmAssociatedSuppliers";
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED", () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
        });

        super.recordLockCheck();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' &&
            this.domain.dmData && this.domain.dmData.dmRecord && this.checkStatus() &&
            this.domain.screenViewOnly == false && this.hasTypeEditAccess()) {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }
    checkStatus(){
        return !(this.domain.dmData.dmRecord.dmStatus === "WA" || this.domain.dmData.dmRecord.dmStatus === "OBS" || this.domain.dmData.dmRecord.dmStatus === "VD");
    }

    loadGridData(): void {
        this.gridData = this.relationService.getRelationRecordList();
    }

    getGridConfig(): TipGridConfig<DmSupplierDTO> {
        let gridColumns = this.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<DmSupplierDTO,
            DmProcessDomain, DmAssociatedSuppliersService>(this, gridColumns, this.domain);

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
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        // Remove if not necessary
        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == 'supplier') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.supplier = args.value;
                    this.domain.relationDataEdited = true;
                };
            }else if(e.dataField == 'notification'){
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    if(args.value == true){
                        e.row.data.notification = 'T';
                    }else{
                        e.row.data.notification = 'F';
                    }
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    showFindFormEllipsis(data: DmSupplierDTO): boolean {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: DmSupplierDTO = {
            "GDmVendorRelPk": 0,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "supplier":       null,
            "siteCode":       null,
            "whoModified":    null,
            "dateModified":   null,
            "businessUnit":   this.userData.businessUnit,
            "notification":   "T",
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    cancelRelationChanges(): void {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    isDuplicateAssociatedSupplier(selectedRelationIndex: number): boolean {
        /**
         ** this function was added here to handle the case when
         ** user tries to modify an existing record into duplicate of another existing relation
         */
        let nRelation = this.gridData.length;
        for(let idx=0; idx<nRelation; idx++){
            if(idx==selectedRelationIndex){
                continue;
            }
            if(this.gridData[idx].supplier==this.gridData[selectedRelationIndex].supplier && this.gridData[idx].siteCode==this.gridData[selectedRelationIndex].siteCode){
                return true;
            }
        }
        return false;
    }

    saveRelationChanges(): void {
        if(this.isDuplicateAssociatedSupplier(this.selectedRelationIndex)){
            this.showWarningMessage("DUPLICATE_SUPPLIER");
            return;
        }

        let dataToSave = [];
        if (this.gridData.length > 0) {
            let param_A: GDmVendorRel = {
                "GDmVendorRelPk":   this.gridData[this.selectedRelationIndex].GDmVendorRelPk ? this.gridData[this.selectedRelationIndex].GDmVendorRelPk : 0,
                "dmsn":             this.gridData[this.selectedRelationIndex].dmsn ? this.gridData[this.selectedRelationIndex].dmsn : 0,
                "supplier":         this.gridData[this.selectedRelationIndex].supplier,
                "siteCode":         this.gridData[this.selectedRelationIndex].siteCode,
                "businessUnit":     this.userData.businessUnit,
                "dmsnBusinessUnit": this.gridData[this.selectedRelationIndex].businessUnit,
                "notification":     this.gridData[this.selectedRelationIndex].notification
            };
            dataToSave.push(param_A);
        }
        if (dataToSave.length > 0) {
            let params: GDmVendorRelRequestDTO = {
                "dmsn":            this.domain.dmData.dmRecord.dmsn,
                "dmVendorRelList": lodash.cloneDeep(dataToSave),
                "businessUnit":    this.userData.businessUnit
            };
            if (params.dmsn > 0) {
                this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                    if ((data.message != "RECORD_UPDATE") && (data.message != "RECORD_SAVE")) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                        this.selectedRelation.GDmVendorRelPk = data.dmVendorRel.GDmVendorRelPk;
                        this.selectedRelation.whoModified = data.dmVendorRel.whoModified;
                        this.selectedRelation.dateModified = data.dmVendorRel.dateModified;
                        this.selectedRelation.siteCode = data.dmVendorRel.siteCode;
                        this.selectedRelation.notification = data.dmVendorRel.notification;
                        this.domain.dmData.suppliers = lodash.cloneDeep(this.gridData);
                        this.domain.dmData.dmNotoficationsList = data.dmNotifications;
                        this.domain.makeDmCopy();
                    }
                });
            } else {
                this.showWarningMessage("ENTER_VALID_DOCUMENT_NUMBER");
            }
        } else {
            this.showWarningMessage("ENTER_VALID_DOCUMENT_NUMBER");
        }
    }

    openDeleteRelationConfirmation(): void {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let vendorRelToSave: GDmVendorRel = {
            "supplier":     this.gridData[this.selectedRelationIndex].supplier,
            "siteCode":     this.gridData[this.selectedRelationIndex].siteCode,
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit
        };
        let params: GDmVendorRelRequestDTO = {
            "dmsn":                     this.domain.dmData.dmRecord.dmsn,
            "dmVendorRelList":          [vendorRelToSave],
            "businessUnit":             this.userData.businessUnit,
            "dmsnBusinessUnit":         this.domain.dmData.dmRecord.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (!data.success) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if(data.dmNotifications){
                    this.domain.dmData.dmNotoficationsList = data.dmNotifications;
                }
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid(): void {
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
            }
        }
        this.domain.dmData.suppliers = lodash.cloneDeep(this.gridData);
        this.domain.makeDmCopy();
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        // Populate with appropriate column configurations
        let columns: Array<TipGridColumn> = [
            {
				"id":	'dmAssociatedSuppliersGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "dataType":  'string',
                "caption":   lang["SUPPLIER"],
                "cellTemplate": "supplierViewTemplate",
                "editCellTemplate": "supplierEditTemplate",
            },
            {
				"id":	'dmAssociatedSuppliersGrid2',
                "alignment":    'center',
                "dataField":    'vname',
                "dataType":     'string',
                "caption":      lang["SUPPLIER_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid3',
                "alignment":    'center',
                "dataField":    'siteCode',
                "dataType":     'string',
                "caption":      lang["SITE_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "visible":      this.userData.businessUnitObj.activateSupplierBySiteCode == 'T'? true : false,
            },
            {
				"id":	'dmAssociatedSuppliersGrid4',
                "alignment":    'center',
                "dataField":    'srCategory',
                "dataType":     'string',
                "caption":      lang["SR_CATEGORY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid5',
                "alignment":    'center',
                "dataField":    'vtype',
                "dataType":     'string',
                "caption":      lang["SUPPLIER_TYPE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid6',
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid7',
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid8',
                "alignment":          'center',
                "dataField":          'notification',
                "caption":            lang["NOTIFICATION"],
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": (rowData, value) => {
                    var newValue = (value == true ? 'T' : 'F');
                    rowData.notification = newValue;
                }
            }
            
        ];
        return columns;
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

    supplierChanged(e: ValueChangedEvent): void {
        let supplierCode = e.value.toUpperCase();
        let params: FindSupplierRequestDTO = {
            "supplier":     supplierCode,
            "businessUnit": this.userData.businessUnit
        };
        this.tipSharedService.angularDataService.findSupplierList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.gVendorDataList && data.gVendorDataList.length > 0) {
                this.supplierFindFormGridClickOK(data.gVendorDataList);
            }
        });
    }

    openSupplierFindForm() {
        this.supplierFindForm.loadComponent().then(element => element.showFindForm());
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
        this.gridData[this.selectedRelationIndex].supplier = selectedRow[0].supplierNumber;
        this.gridData[this.selectedRelationIndex].siteCode = selectedRow[0].siteCode;
        this.gridData[this.selectedRelationIndex].srCategory = selectedRow[0].srCategory;
        this.gridData[this.selectedRelationIndex].vname = selectedRow[0].vName;
        this.gridData[this.selectedRelationIndex].vtype = selectedRow[0].vType;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.refresh();
        this.domain.relationDataEdited = true;
    }
}
