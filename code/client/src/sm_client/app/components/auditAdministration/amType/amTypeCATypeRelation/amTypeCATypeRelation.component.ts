// 'use strict';
// import $log from 'hlog';
// import lodash from 'lodash';
// import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
// import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// import { AmTypeCATypeRelationService } from './amTypeCATypeRelation.service';
// import { AmTypeService } from './../amType.service';
// import { AmTypeDomain } from './../amType.domain';
// import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
// import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
// import { CaTypeRelationDTO } from 'src/sm_client/app/common/dataservice/dto/CaTypeRelationDTO.model';
// import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
// import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
// import { AmTypeCommonController } from './../amTypeCommon.controller';
// import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
// import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
// import { UpdateAmTypeToCaTypeRequestDTO } from './../../../../common/dataservice/dto/updateAmTypeToCaTypeRequestDTO.model';
// import { CaTypeRequestDTO } from './../../../../common/dataservice/dto/caTypeRequestDTO.model';
// import { AmTypeToCaTypeListRequestDTO } from './../../../../common/dataservice/dto/amTypeToCaTypeListRequestDTO.model';
// import { CleanUpEvents, StateTransitionInfo } from './../../../baseComponent.controller';
// import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';

// @Component({
//     selector: 'am-type-ca-type-relation',
//     templateUrl: './amTypeCATypeRelation.html'
// })
// export class AmTypeCATypeRelationComponent extends AmTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
//     RelationTabInterface<CaTypeRelationDTO, AmTypeDomain, AmTypeCATypeRelationService> {

//     domain: AmTypeDomain;
//     relationService: AmTypeCATypeRelationService;
//     selectedRelationIndex: number;
//     selectedRelation: CaTypeRelationDTO;
//     selectedRelationOriginalData: CaTypeRelationDTO;
//     relationIsScreenReadOnly: boolean;
//     isCreatingNewRelation: boolean;
//     disableDeleteButton: boolean;
//     selectMultipleRelation: boolean;
//     gridData: CaTypeRelationDTO[];
//     gridHelper: GridHelper;
//     gridConfig: TipGridConfig<CaTypeRelationDTO>;
//     gridContainer: string;
//     gridContainerGenericName: string;
//     caTypeList: CaType[];
//     @ViewChild("amTypeCATypeRelationGrid") dataGrid: GridComponent;

//     constructor(relationService: AmTypeCATypeRelationService, amTypeDomain: AmTypeDomain,
//         AmTypeService: AmTypeService, tipSharedService: TipSharedService) {
//         super("amTypeCATypeRelation", amTypeDomain, tipSharedService, AmTypeService);
//         this.relationService = relationService;
//         this.domain = amTypeDomain;
//     }

//     ngOnInit(): void {
//         super.onInit();
//         this.gridData = [];
//         this.selectedRelation = {};
//         this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AM_TYPE_CA_TYPE_REL_GRID_CONTAINER;
//         this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.AM_TYPE_CA_TYPE_REL_GRID_GENERIC_NAME;
//         this.selectedRelationIndex = 0;
//         this.isCreatingNewRelation = false;
//         this.domain.relationDataEdited = false;
//         this.setEditingAccess();

//         this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
//             this.vari = this.tipSharedService.angularDataService.returnLanguage();
//             this.gridConfig = this.getGridConfig();
//         });
        
//         this.subscribeToEventQueueService(this.domain, "AM_TYPE_RECORD_CHANGED", () => {
//             this.loadGridData();
//             this.setEditingAccess();
//         });
//     }

//     ngAfterViewInit() {
//         this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
//         this.gridConfig = this.getGridConfig();
//         this.loadGridData();
//     }

//     ngOnDestroy(): void {
//         super.onDestroy();
//     }

//     setEditingAccess() {
//         if (this.domain.currentSelectedRecord) {
//             this.relationIsScreenReadOnly = this.domain.showHistory || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit);
//         } else {
//             this.relationIsScreenReadOnly = true;
//         }
//     }

//     loadGridData() {
//         this.loadCaTypeList();
//         const params: AmTypeToCaTypeListRequestDTO = {
//             "amType":       this.domain.currentSelectedRecord.auditTypeCode,
//             "businessUnit": this.userData.businessUnit
//         };
//         this.relationService.getAmTypeToCaTypeList(params).subscribe(data => {
//             if (data.message) {
//                 this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
//             } else {
//                 if (data.caTypeList != null) {
//                     this.gridData = data.caTypeList;
//                 } else {
//                     this.gridData = [];
//                 }
//             }
//         });
//     }

//     getGridConfig() {
//         let gridColumns = this.relationService.getGridColumns(this);
//         let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CaTypeRelationDTO,
//             AmTypeDomain, AmTypeCATypeRelationService>(this, gridColumns, this.domain);

//         gridConfig.onCellClick = (e) => {
//             if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
//                 this.disableDeleteButton = true;
//                 e.component.columnOption("caType", "allowEditing", false);
//             } else {
//                 this.disableDeleteButton = false;
//                 e.component.columnOption("caType", "allowEditing", true);
//             }
//             if (this.domain.relationDataEdited == false) {
//                 if (e.data) {
//                     this.selectedRelationIndex = this.gridData.indexOf(e.data);
//                     e.component.selectRowsByIndexes([this.selectedRelationIndex]);
//                 }
//                 this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
//             }
//         };

//         gridConfig.onEditorPreparing = (e) => {
//             if (e.dataField == 'caType') {
//                 e.editorOptions.onValueChanged = (args) => {
//                     $log.info('onValueChanged', args);
//                     e.row.data.caType = args.value;
//                     this.domain.relationDataEdited = true;
//                 };
//             }
//         };

//         gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
//         gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridColumns);

//         return gridConfig;
//     }

//     loadCaTypeList() {
//         const params: CaTypeRequestDTO = {
//             "businessUnit": this.userData.businessUnit
//         };
//         return this.relationService.getCATypeList(params).subscribe(data => {
//             if (data.caTypeList) {
//                 this.caTypeList = data.caTypeList;
//             }
//         });
//     }

//     addRelation() {
//         this.isCreatingNewRelation = true;
//         this.domain.relationDataEdited = true;
//         let newRelation = {
//             "amTypeCaTypeRelPk": 0,
//             "amType":            this.domain.currentSelectedRecord.auditTypeCode,
//             "caType":            '',
//             "description":       '',
//             "businessUnit":      this.userData.businessUnit
//         };
//         this.gridData.push(newRelation);
//         this.selectedRelation = newRelation;
//         this.selectedRelationIndex = this.gridData.length - 1;
//         let dataGrid = this.dataGrid.getGridInstance();
//         dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
//     }

//     cancelRelationChanges() {
//         if (this.isCreatingNewRelation) {
//             this.gridData.splice(this.gridData.length - 1, 1);
//             if (this.gridData.length > 0) {
//                 this.selectedRelationIndex = 0;
//                 this.selectedRelation = this.gridData[this.selectedRelationIndex];
//                 let dataGrid = this.dataGrid.getGridInstance();
//                 dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
//             }
//         } else {
//             this.selectedRelation = this.selectedRelationOriginalData;
//             this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
//         }
//         this.isCreatingNewRelation = false;
//         this.domain.relationDataEdited = false;
//     }

//     saveRelationChanges() {
//         let params: UpdateAmTypeToCaTypeRequestDTO = {
//             "caType":       this.selectedRelation,
//             "auditType":    this.domain.currentSelectedRecord.auditTypeCode,
//             "businessUnit": this.userData.businessUnit,
//             "isDeleting":   false
//         };
//         return this.relationService.saveAmTypeToCaTypeRel(params).subscribe(data => {
//             if (data.message) {
//                 this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
//             } else {
//                 this.gridData = data.caTypeList;
//                 this.isCreatingNewRelation = false;
//                 this.domain.relationDataEdited = false;
//             }
//         });
//     }

//     openDeleteRelationConfirmation() {
//         this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
//             if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
//                 this.deleteRelation();
//             }
//         });
//     }

//     deleteRelation() {
//         let params: UpdateAmTypeToCaTypeRequestDTO = {
//             "caType":       this.selectedRelation,
//             "auditType":    this.domain.currentSelectedRecord.auditTypeCode,
//             "businessUnit": this.userData.businessUnit,
//             "isDeleting":   true
//         };
//         this.relationService.saveAmTypeToCaTypeRel(params).subscribe(data => {
//             if (data.message) {
//                 this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
//             } else {
//                 this.removeFromRelationGrid();
//             }
//         });
//     }

//     removeFromRelationGrid() {
//         if (this.gridData && this.gridData.length > 0) {
//             let index = this.gridData.indexOf(this.selectedRelation);
//             if (index != -1) {
//                 this.gridData.splice(index, 1);
//                 if (this.gridData.length > 0) {
//                     if (this.gridData.length == index) {
//                         this.selectedRelationIndex--;
//                     }
//                     let dataGrid = this.dataGrid.getGridInstance();
//                     dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
//                     this.selectedRelation = this.gridData[this.selectedRelationIndex];
//                 } else {
//                     this.selectedRelationIndex = 0;
//                     this.selectedRelation = {};
//                 }
//             }
//         }
//     }

//     cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
//         $log.info( "cleanup eventType =" + eventType );
//         var doLogout = true;
//         switch ( eventType ) {
//             case "stateChange":
//                 super.cleanup();
//                 $log.info("goingtostate=", transitionInfo.goingToState);
//                 if ( this.domain.relationDataEdited ) {
//                     this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
//                     this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
//                     doLogout = false;
//                 }
//                 break;
//             case "tip:download":
//                 doLogout = false;
//                 break;
//             case "unloadHandler":
//                 super.cleanup("unloadHandler");  
//                 break;
//             case "tip:logout":
//                 super.cleanup(eventType); 
//                 $log.info("unloadHandler");
//                 doLogout = false;
//                 break;
//         }
//         return doLogout;
//     }
// }
