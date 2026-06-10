'use strict';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RiMaintenanceCommonController } from '../riMaintenanceCommon.controller';
import { ReceivingInspectionTraceableCodesService } from './riMaintenanceTraceableCodes.service';
import { RiMaintenanceDomain } from '../riMaintenance.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiParametersDomain } from '../../riAdministration/riParameters/riParameters.domain';
import { ReceivingMaintenanceService } from '../riMaintenance.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { RiMaintenanceSerialNumber } from '../riMaintenanceSerialNumber/riMaintenanceSerialNumber.component';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
@Component({
	selector: 'ri-maintenance-traceable-codes',
	templateUrl: './riMaintenanceTraceableCodes.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        ManufacturerFindFormComponent,
        RiMaintenanceSerialNumber,
        TipTrueFalseValueDirective,
        CapitalizeDirective,
        DxTextBoxModule
    ],  })
export class ReceivingInspectionTraceableCodes extends  RiMaintenanceCommonController implements OnInit, OnDestroy, AfterViewInit  {
    fromState:string;
    riMaintenanceTraceableCodesListGridContainer: string;
    riMaintenanceTraceableCodesListGenericName:string;
    currentTraceableCodesIndex:number;
    commentsSaved:boolean;
    riMaintenanceTraceableCodesListGridConfig: TipGridConfig<any>;
    origTraceableCode: any;
    editAccessBasedOnModuleSetup: boolean;
    firstLoad: boolean;
    qyeryButton:boolean;
    editedTraceableCode:any;
    stateParams:any;
    editableTraceableCode:any;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<any>;
    findFormLoaded:any;
   
    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    @ViewChild(ManufacturerFindFormComponent) set manufacturerFindFormInit(element: ManufacturerFindFormComponent) {
        this.manufacturerFindForm.componentSetter(element);
    }

    riMaintenanceSerialNumber = new LazyLoadedChildHelper<RiMaintenanceSerialNumber>();
    @ViewChild(RiMaintenanceSerialNumber) set RiMaintenanceSerialNumberInit(element: RiMaintenanceSerialNumber) {
        this.riMaintenanceSerialNumber.componentSetter(element);
    }

    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild('deleteCommentsModel', { static: false }) deleteCommentsModel: ElementRef;
    @ViewChild('saveCommentsModel', { static: false }) saveCommentsModel: ElementRef;
    constructor(public riMaintenanceTraceableCodesService: ReceivingInspectionTraceableCodesService, public riMaintenanceDomain: RiMaintenanceDomain,
         public riMaintenanceService: ReceivingMaintenanceService, public riParametersDomain: RiParametersDomain, public tipSharedService:TipSharedService, router: Router) {
        super("riMaintenanceTraceableCodes", riMaintenanceService, riMaintenanceDomain, tipSharedService, router);

        this.riMaintenanceTraceableCodesService = riMaintenanceTraceableCodesService;
        
        this.riMaintenanceService = riMaintenanceService;
        
    }
    ngOnInit(): void {
        super.onInit();
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.fromState = this.stateParams.fromState;
        this.firstLoad = false;
        this.qyeryButton = false;
        this.riMaintenanceTraceableCodesListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_MAINTENANCE_TRACEABLE_CODE_LIST_GRID_CONTAINER;
        this.riMaintenanceTraceableCodesListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_MAINTENANCE_TRACEABLE_CODE_LIST_GENERIC_NAME;
        this.domain.currentSelectedTraceableCode = null;
        this.domain.currentTraceableCodesIndex = 0;
        this.editedTraceableCode = null;
        this.domain.subrecordIsEdited = false;
        this.commentsSaved = false;
        this.origTraceableCode = null;
        this.domain.riMaintenanceTraceableCodesListData = [];
        this.riMaintenanceTraceableCodesListGridConfig = {};
        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);
        this.findFormLoaded = {};

        this.subscribeToEventQueueService(this.domain, "RI_MAINTENANCE_RECORD_CHANGED", (event) => {
			this.gridDataSource.setFirstLoad(true);
            this.initializeRiTraceableCodesFields();
        });

        this.subscribeToEventQueueService(this.domain, "RI_MAINTENANCE_INITIALIZE_LAYOUT", (event) => {
            this.initializeUILayout();
        });
       
        this.subscribeToEventQueueService(this.domain, "CANCEL_RI_MAINTENANCE_CHANGES", (event) => {
            this.resetTransactListData();
            this.initializeUILayout();
            this.loadRiComment();
        });
      
        this.subscribeToEventQueueService(this.domain, "RI_SETUP_LOADED", (event) => {
            this.initializeUILayout();
        });
      
        this.subscribeToEventQueueService(this.domain, "CANCEL_RI_PARAMETERS_CHANGES", (event) => {
            this.initializeUILayout();
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        });
    
        this.subscribeToEventQueueService(this.domain, "CREATE_RI_PARAMETER_REVISION", (event) => {
            this.initializeUILayout();
        });
      
        this.subscribeToEventQueueService(this.domain, "SAVE_RI_MAINTENANCE_CHANGES", (event) => {
            this.initializeUILayout();
            this.updateTraceFromHost();
        });
    
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
                this.activate();
         });
        } else {
            this.activate();
        }

        if (this.stateParams.focusId) {
            setTimeout(() => {
                $(`#${this.stateParams.focusId}`).focus();
            }, 500);
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.riMaintenanceTraceableCodesListGridContainer, this.riMaintenanceTraceableCodesListGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalTraceableGridData.bind(this.domain),
            this.domain.getCurrentTraceableGridResults.bind(this.domain),
            this.domain.getCurrentTraceableRecord.bind(this.domain),
            this.domain.getCurrentTraceableRecordIndex.bind(this.domain),
            this.domain.setCurrentTraceableGridResults.bind(this.domain),
            this.domain.setCurrentTraceableRecord.bind(this.domain),
            this.domain.setCurrentTraceableRecordIndex.bind(this.domain),
        );

        this.initializeUILayout();
    }

    createMapSource () {
       this.gridDataSource.refreshMapSource();
    }

    activate() {
        if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
            this.initializeRiTraceableCodesFields();
        }
    }

    initializeRiTraceableCodesFields() {
        this.domain.isFieldsReadOnly = this.domain.isScreenReadOnly || this.domain.isRecordInactive();
       this.domain.riMaintenanceTraceableCodesListData = this.domain.modifiedRiIdentRec.transactList || [];
        //this.createMapSource();
        
        this.updateTraceFromHost();
    }

    resetTransactListData(): void {
        this.domain.modifiedRiIdentRec.transactList = this.domain.riMaintenanceTraceableCodesListData;
    }

    initializeUILayout() {
        this.riMaintenanceTraceableCodesListGridConfig = this.riMaintenanceTraceableCodesSetGridConfig(this);
        if (this.dataGrid.getGridInstance()) {
            this.dataGrid.getGridInstance().refresh();
        }
    }

    riMaintenanceTraceableCodesSetGridConfig ( self ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riMaintenanceTraceableCodesListGridContainer);
        gridConfig.columns = this.riMaintenanceTraceableCodesService.getListGridColumns( this.lang(), this.domain );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.editing.allowUpdating = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
       
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.domain.riMaintenanceTraceableCodesListData) {
            this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this),
            })
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.setTraceableCodeAfterSorting.bind(this),
            });
        }
            
        };
      
         gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if ((this.editedTraceableCode && e.key != this.editedTraceableCode) || e.key.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            } else if (!this.editedTraceableCode) {
                this.editedTraceableCode = e.key;
                this.domain.subrecordIsEdited = true;
                this.origTraceableCode = lodash.cloneDeep(e.key);
                this.domain.currentTraceableCodesIndex = e.component.getRowIndexByKey(e.key);
                this.setTraceableCode(this.editedTraceableCode);
                
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.editedTraceableCode) {
                this.domain.currentTraceableCodesIndex = this.domain.currentTraceableCodesGridResults.indexOf(e.data)
                this.setTraceableCode(e.data);
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
        };
    
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
    setTraceableCodeAfterSorting(){
        this.setTraceableCode(this.domain.currentTraceableCodesGridResults[0]);
    } 

    updataManufacturerValue(e, options){
        options.setValue(e.value ? e.value.toUpperCase() : '');   
    }

    updateTraceFromHost() {
        let datagrid = this.dataGrid?.getGridInstance();
        if (datagrid) {
            datagrid.columnOption('dateCode', 'allowEditing', !this.domain.riIdentRec.trace.dateFromHost);
            datagrid.columnOption('lotCode', 'allowEditing', !this.domain.riIdentRec.trace.lotFromHost);
            datagrid.columnOption('heatCode', 'allowEditing', !this.domain.riIdentRec.trace.heatFromHost);
        }
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        //dataGrid.selectRows([this.domain.currentSelectedTraceableCode], false);
        dataGrid.selectRows([this.domain.currentTraceableCodesGridResults[this.domain.currentTraceableCodesIndex]], false);
    }

    allowFirstTraceableCode() {
        return this.domain.currentTraceableCodesIndex != 0 &&this.domain.riMaintenanceTraceableCodesListData.length;
    }

    allowPrevTraceableCode() {
        return this.domain.currentTraceableCodesIndex != 0 &&this.domain.riMaintenanceTraceableCodesListData.length;
    }

    allowNextTraceableCode() {
        return this.domain.currentTraceableCodesIndex != this.domain.riMaintenanceTraceableCodesListData.length - 1 && this.domain.riMaintenanceTraceableCodesListData.length;
    }

    allowLastTraceableCode() {
        return this.domain.currentTraceableCodesIndex !=this.domain.riMaintenanceTraceableCodesListData.length - 1 &&this.domain.riMaintenanceTraceableCodesListData.length;
    }

    prevTraceableCode() {
        if (this.domain.currentTraceableCodesGridResults && this.domain.currentTraceableCodesGridResults.length > 1 && this.domain.currentTraceableCodesIndex > 0) {
            this.domain.currentTraceableCodesIndex--;
            this.setTraceableCode(this.domain.currentTraceableCodesGridResults[this.domain.currentTraceableCodesIndex]);
        }
    }

    nextTraceableCode() {
        if (this.domain.currentTraceableCodesGridResults && this.domain.currentTraceableCodesGridResults.length > 1 && this.domain.currentTraceableCodesIndex < this.domain.currentTraceableCodesGridResults.length - 1) {
            this.domain.currentTraceableCodesIndex++;
            this.setTraceableCode(this.domain.currentTraceableCodesGridResults[this.domain.currentTraceableCodesIndex]);
        }
    }

    firstTraceableCode() {
        if (this.domain.currentTraceableCodesGridResults && this.domain.currentTraceableCodesGridResults.length > 1) {
            this.domain.currentTraceableCodesIndex = 0;
            this.setTraceableCode(this.domain.currentTraceableCodesGridResults[this.domain.currentTraceableCodesIndex]);
        }
    }

    lastTraceableCode() {
        if (this.domain.currentTraceableCodesGridResults && this.domain.currentTraceableCodesGridResults.length > 1) {
            this.domain.currentTraceableCodesIndex = this.domain.currentTraceableCodesGridResults.length - 1;
            this.setTraceableCode(this.domain.currentTraceableCodesGridResults[this.domain.currentTraceableCodesIndex]);
        }
    }

    setTraceableCode(record) {
        this.domain.currentSelectedTraceableCode = record;
        if (record) {
            this.changeSelectedRow();
        }
    }

    canDeleteTraceableCode() {
        return !listNullOrEmpty(this.domain.currentTraceableCodesGridResults) && this.domain.currentSelectedTraceableCode && !this.editedTraceableCode;
    }

    deleteTraceableCode() {
        if (this.canDeleteTraceableCode()) {
            if (this.domain.riSetup.forceRiMaintCmnts == "T" && (!this.commentsSaved || !this.domain.modifiedRiIdentRec.riRecord.riComment)) {
               ($(this.deleteCommentsModel.nativeElement) as any).modal('show');
                return;
            }
            this.tipSharedService.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "riTransactRecord": this.domain.currentSelectedTraceableCode,
                        "isNew":            false,
                        "businessUnit":     this.userData.businessUnit
                    };
                    delete params.riTransactRecord.manufacturerDesc;
                    params.riTransactRecord.rstatus = 'I';
                    this.riMaintenanceTraceableCodesService.updateSaveRiTransact(params).subscribe(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message] ? this.lang()[data.message] : data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
							for (let i = 0; i <this.domain.riMaintenanceTraceableCodesListData.length; i++) {
                                if (this.domain.riMaintenanceTraceableCodesListData[i].riTransactSn == this.domain.currentSelectedTraceableCode.riTransactSn) {
                                   this.domain.riMaintenanceTraceableCodesListData.splice(i, 1);
                                }
                            }
							this.domain.currentTraceableCodesGridResults.splice(this.domain.currentTraceableCodesIndex, 1);

                            setTimeout(() => {
                                if (this.domain.currentTraceableCodesIndex > 0) {
                                    this.domain.currentTraceableCodesIndex--;
                                }
                                
                                this.commentsSaved = false;
                                this.createMapSource();
                                this.dataGrid.getGridInstance().refresh();
                                if (this.domain.currentTraceableCodesGridResults[this.domain.currentTraceableCodesIndex]) {
                                    this.setTraceableCode(this.domain.currentTraceableCodesGridResults[this.domain.currentTraceableCodesIndex]);
                                } else {
                                    this.domain.currentSelectedTraceableCode = null;
                                }
                            }, 0);
                        }
                    });
                }
            });
        }
    }

    canSaveTraceableCode() {
        return this.editedTraceableCode;
    }

    convertDatesForServer(traceableCode) {
        let newTraceableCode = lodash.cloneDeep(traceableCode);
        if (traceableCode.dateTransact) {
            newTraceableCode.dateTransact = dateToFrmtDateDetailed(traceableCode.dateTransact);
        }
        if (traceableCode.shelfLifeExpire) {
            newTraceableCode.shelfLifeExpire = dateToFrmtDateDetailed(traceableCode.shelfLifeExpire);
        }
        return newTraceableCode;
    }

    saveTraceableCodeChanges() {
        if (this.canSaveTraceableCode()) {
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.saveEditData().then(() => {
                if (this.domain.riSetup.forceRiMaintCmnts == "T" && (!this.commentsSaved || !this.domain.modifiedRiIdentRec.riRecord.riComment)) {
                    ($(this.saveCommentsModel.nativeElement) as any).modal('show');
                    return;
                }
                let params = {
                    "riTransactRecord": this.convertDatesForServer(this.editedTraceableCode),
                    "isNew":            false,
                    "businessUnit":     this.userData.businessUnit
                };
                delete params.riTransactRecord.manufacturerDesc;
                this.riMaintenanceTraceableCodesService.updateSaveRiTransact(params).subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message] ? this.lang()[data.message] : data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        for (let i = 0; i <this.domain.riMaintenanceTraceableCodesListData.length; i++) {
                            if (this.domain.riMaintenanceTraceableCodesListData[i].riTransactSn == data.riTransactRecord.riTransactSn) {
                               this.domain.riMaintenanceTraceableCodesListData.splice(i, 1, data.riTransactRecord);
                            }
                        }

                        for (let i = 0; i <this.domain.currentTraceableCodesGridResults.length; i++) {
                            if (this.domain.currentTraceableCodesGridResults[i].riTransactSn == data.riTransactRecord.riTransactSn) {
                                this.domain.currentTraceableCodesIndex = i;
                               this.domain.currentTraceableCodesGridResults.splice(i, 1, data.riTransactRecord);
                            }
                        }
                        
                        setTimeout(() => {
                            this.createMapSource();
                            this.setTraceableCode(this.domain.currentTraceableCodesGridResults[this.domain.currentTraceableCodesIndex]);
                            this.editedTraceableCode = null;
                            this.domain.subrecordIsEdited = false;
                            this.commentsSaved = false;
                            this.origTraceableCode = null;
                            this.dataGrid.getGridInstance().refresh();
                        }, 100);
                    }
                });
            });
        }
    }

    saveComments(eventName) {
        if (this.domain.modifiedRiIdentRec != null && this.domain.modifiedRiIdentRec.riRecord != null) {
            let params = {
                "risn":              this.domain.modifiedRiIdentRec.riRecord.risn,
                "auditCommentsText": this.domain.modifiedRiIdentRec.riRecord.riComment,
                "auditCommentsMtsn": this.domain.modifiedRiIdentRec.riRecord.auditCommentsMtsn,
                "businessUnit":      this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            };
            this.riMaintenanceTraceableCodesService.saveRiComment(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message] ? this.lang()[data.message] : data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riCommentOld = this.domain.modifiedRiIdentRec.riRecord.riComment;
                    this.domain.modifiedRiIdentRec.riRecord.auditCommentsMtsn = data.auditCommentsMtsn;
                    this.domain.riIdentRec.riRecord.auditCommentsMtsn =  data.auditCommentsMtsn;
                    this.commentsSaved = true;
                    if (eventName == 'save') {
                        this.saveTraceableCodeChanges();
                    } else if (eventName == 'delete') {
                        this.deleteTraceableCode();
                    }
                }
            });
        }
    }

    canCancelTraceableCode() {
        return this.editedTraceableCode;
    }

    cancelTraceableCodeChanges() {
        if (this.canCancelTraceableCode()) {
            if (this.origTraceableCode) {
                for (let i = 0; i <this.domain.riMaintenanceTraceableCodesListData.length; i++) {
                    if (this.domain.riMaintenanceTraceableCodesListData[i].riTransactSn == this.origTraceableCode.riTransactSn) {
                       this.domain.riMaintenanceTraceableCodesListData.splice(i, 1, this.origTraceableCode);
                    }
                }
            } else {
                for (let i = 0; i <this.domain.riMaintenanceTraceableCodesListData.length; i++) {
                    if (!this.domain.riMaintenanceTraceableCodesListData[i].riTransactSn) {
                       this.domain.riMaintenanceTraceableCodesListData.splice(i, 1);
                    }
                }
            }
            setTimeout(() => {
                this.createMapSource();
                this.setTraceableCode(this.domain.currentTraceableCodesGridResults[this.domain.currentTraceableCodesIndex]);
                this.editedTraceableCode = null;
                this.domain.subrecordIsEdited = false;
                this.origTraceableCode = null;
            }, 0);
        }
    }

    openManufacturerFind(rowIndex) {
        this.findFormLoaded.manufacturer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            if (!this.editableTraceableCode) {
                this.editableTraceableCode = this.domain.currentTraceableCodesGridResults[rowIndex];
                this.origTraceableCode = lodash.cloneDeep(this.editableTraceableCode);
            } else if (this.editableTraceableCode != this.domain.currentTraceableCodesGridResults[rowIndex]) {
                return;
            }
            this.handleQuery('manufacturerQuery');
           this.manufacturerFindForm.loadComponent().then((element)=>{
                       element.showFindForm();
           });
        }, 0);
    }

    manufacturerFindFormGridClickOK(rows) {
        this.editableTraceableCode.manufacturer = this.singleValueFromArray(rows, 'manufacturer');
        this.editableTraceableCode.manufacturerDesc = this.singleValueFromArray(rows, 'manufacturerDesc');
        this.handleOK('manufacturerQuery');
    }

    manufacturerFindFormClickCancel() {
        this.handleCancel('manufacturerQuery');
    }

    handleQuery(id) {
        showModal('#'+id);
    }

    handleOK(id) {
        hideModal('#'+id);
    }

    handleCancel(id) {
        hideModal('#'+id);
    }

    singleValueFromArray(array, field) {
        return array && array.length > 0 && array[0][field] != undefined && array[0][field] != null ? array[0][field] : "";
    }

    defaultAll() {
        if (!this.editedTraceableCode) {
            this.transactList = lodash.cloneDeep(this.domain.riMaintenanceTraceableCodesListData);
            for (let row of this.transactList) {
                if (!this.domain.modifiedRiIdentRec.trace.dateFromHost) {
                    row.dateCode = this.domain.modifiedRiIdentRec.trace.defaultDateCode;
                }
                if (!this.domain.modifiedRiIdentRec.trace.lotFromHost) {
                    row.lotCode = this.domain.modifiedRiIdentRec.trace.defaultLotCode;
                }
                if (!this.domain.modifiedRiIdentRec.trace.heatFromHost) {
                    row.heatCode = this.domain.modifiedRiIdentRec.trace.defaultHeatCode;
                }
            }
            this.saveRITransactList(true, false).then((res:any) => {
                if (res.yes) {
                    this.reinspectRecord();
                }
                this.fillArray(res.transactList, this.domain.modifiedRiIdentRec.transactList);
                this.createMapSource();
            });
        }
    }

    openRiMaintenanceSerialNumberModal() {
       this.riMaintenanceSerialNumber.loadComponent().then(element=>{
            element.showRiMaintenanceSerialNumberModal();
       })
    }

    valueChanged() {
        this.domain.isTraceableCodesTabEdited = true;
        super.valueChanged();
    }

    updateSerialList(data) {
        this.transactList = lodash.cloneDeep(data);
        this.saveRITransactList(true, true).then((res:any) => {
            if (res.yes) {
                this.reinspectRecord();
            }
            this.fillArray(res.transactList, this.domain.modifiedRiIdentRec.transactList);
            this.createMapSource();
         
            this.domain.modifiedRiIdentRec.riRecord.isSerialized = (res.transactList.length) ? 'T' : 'F';
            this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (res.transactList.length) ? 'T' : 'F';
            this.gridDataSource.setFirstLoad(true);
            this.clearFilterAndRefresh();
        }).catch(err => {
            
        });
    }

    clearFilterAndRefresh(): void {
        let dataGrid = this.dataGrid.getGridInstance();
        if(dataGrid) {
            dataGrid.clearFilter();
            dataGrid.refresh();
        }
    }

    reinspectRecord() {
        this.domain.modifiedRiIdentRec.riRecord.reinspect = 'T';
        this.valueChanged();
    }
}

