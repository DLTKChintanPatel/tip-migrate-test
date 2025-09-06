import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { PartGroupDomain } from "../partGroup.domain";
import { PartGroupClauseCodeRelationService } from "./partGroupClauseCodeRelation.service";
import { PartGroupCommonController } from "../partGroupCommon.controller";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { PurchasingDetailClauseListRequestDTO } from "src/sm_client/app/common/dataservice/dto/purchasingDetailClauseListRequestDTO.model";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import * as lodash from 'lodash';
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { PartGroupClauseCodeRelationListRequestDTO } from "src/sm_client/app/common/dataservice/dto/partGroupClauseCodeRelationListRequestDTO.model";
import { ClauseCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/clauseCodeListRequestDTO.model";
import { PartGroupClauseCodeRelationUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/partGroupClauseCodeRelationUpdateRequestDTO.model";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { PartGroupClauseCodeRelationDTO } from "src/sm_client/app/common/dataservice/dto/partGroupClauseCodeRelationDTO.model";

@Component({
    selector: 'part-group-clause-code-relation',
    templateUrl: './partGroupClauseCodeRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,        GridComponent,
        FormsModule
    ]
})

export class PartGroupClauseCodeRelation extends PartGroupCommonController implements OnInit, OnDestroy, AfterViewInit{
    partGroupClauseCodeRelationService: PartGroupClauseCodeRelationService;
    angularDataService: AngularDataService;
    domain: PartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    gridCanEdit: boolean;
    clauseCodeAttachmentSettings: TipAttachmentSettings;
    activeClauseList: string[];
    partGroupClauseCodeRelationListGridContainer: string;
    partGroupClauseCodeRelationListGenericName: string;
    screenIsViewOnly: boolean;
    newRelation: boolean;
    memoLoading: boolean;
    commentChanged: boolean;
    warningMessage: string;
    activeInactiveClauseList: string[];
    clauseCode: string;
    clauseCodeCommentsModel: string;
    partGroupClauseCodeRelationDataGrid: any;
    partGroupClauseCodeRelationGridHelper: GridHelper;
    partGroupClauseCodeRelationListData: PartGroupClauseCodeRelationDTO[];
    partGroupClauseCodeRelationListGridConfig: TipGridConfig<PartGroupClauseCodeRelationDTO>;
    originalClauseCodeRelationData: PartGroupClauseCodeRelationDTO[];
    selectedRelationKey: PartGroupClauseCodeRelationDTO;
   
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild("clauseCodeToolbar") clauseCodeToolbar: TipAttachmentBarComponent;
    @ViewChild("clauseCodeNotesContainer") clauseCodeNotesContainer: DxHtmlEditorComponent;

    constructor(partGroupClauseCodeRelationService: PartGroupClauseCodeRelationService, angularDataService: AngularDataService, partGroupDomain: PartGroupDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("partGroupClauseCodeRelation", angularDataService, navigationService, partGroupDomain, tipSharedService, router);
        this.partGroupClauseCodeRelationService = partGroupClauseCodeRelationService;
        this.angularDataService = angularDataService;
        this.domain = partGroupDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.warningMessage = "";
        this.partGroupClauseCodeRelationListData = [];
        this.activeClauseList = [];
        this.activeInactiveClauseList = [];
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.recordEdited = false;
        this.newRelation = false;
        this.selectedRelationKey = null;
        this.clauseCode = null;
    }

    ngAfterViewInit(): void {
        this.partGroupClauseCodeRelationGridHelper = new GridHelper(this.angularDataService, this.partGroupClauseCodeRelationListGridContainer, this.partGroupClauseCodeRelationListGenericName, this.dataGrid.getGridInstance());
        this.partGroupClauseCodeRelationDataGrid = this.dataGrid;
        this.setEditorConfig();
    }

    ngOnInit(): void {
        super.onInit();
        this.partGroupClauseCodeRelationListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.PART_GROUP_CLAUSE_CODE_RELATION_LIST_GRID_CONTAINER;
        this.partGroupClauseCodeRelationListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.PART_GROUP_CLAUSE_CODE_RELATION_LIST_GENERIC_NAME;
        this.loadData();
        this.subscribeToEventQueueService(this.domain,  'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        } );
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        } );
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadPartGroupClauseCodeRelationList();
        } );
        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.saveData();
        } );
        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.cancelData();
        } );
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.loadPartGroupClauseCodeRelationList();
        } );
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.gridCanEdit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup && !this.domain.viewOnly && this.domain.currentSelectedRecord.RStatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.clauseCodeAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.clauseCodeAttachmentSettings);
        this.loadPartGroupClauseCodeRelationList();
        this.getClauseList();
    }

    getClauseList() {
        let userData = this.angularDataService.getUser().getUserData();
        let params: PurchasingDetailClauseListRequestDTO = {
            "loginId":            userData.loginId,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "rStatus":            'A'
        };
        this.partGroupClauseCodeRelationService.getPurchasingDetailClauseList(params).subscribe(data => {
            let message = data.length > 0 ?  data[0].message : "";
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.activeClauseList = data.map(item => item.clauseCode);
                this.updateActiveInactiveClauseList();
            }
            this.partGroupClauseCodeRelationListGridConfig = this.partGroupClauseCodeRelationSetGridConfig();
        });
    }

    partGroupClauseCodeRelationSetGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.partGroupClauseCodeRelationListGridContainer);
        gridConfig.columns = this.getPartGroupClauseCodeRelationGridColumns( this.vari[0] );
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = this.partGroupClauseCodeRelationDataGrid.getGridInstance(this.partGroupClauseCodeRelationListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes([0]);
            }
        };
        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
        //     superCustomizeColumns( columns );
        //     if ( refreshColumnOnly ) {
        //         return;
        //     }
        //     $.each( columns, ( index, col ) => {
        //         if(col.dataField === 'clauseCode'){
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.clauseCode) {
        //                     container.append(`${options.data.clauseCode} `);
        //                 } else {
        //                     container.append(` `);
        //                 }
        //                 let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
        //                 container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.domain.viewOnly || vm.domain.currentSelectedRecord.RStatus == 'I' || vm.currentSelectedRecord.businessUnit !== vm.userData.businessUnit || (vm.domain.recordEdited && ${options.rowIndex} != ${selectedRelationIndex})" ng-click="vm.openClauseCodeFindForm(${options.rowIndex})"></i>`)(self.$scope));
        //             };
        //         }
        //     } );
        // };
        let self = this;
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'clauseCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.activeInactiveClauseList
                            };
                            return dataSourceConfiguration;
                        }
                    };
                }
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow' && e.dataField == 'clauseCode') {
                e.editorOptions.maxLength = 20;
                $(e.editorElement).addClass("uppercase");

                if (e.value != null) {
                    if (e.value == "" || this.activeClauseList.indexOf(e.value) != -1) {
                        e.editorOptions.dataSource = this.activeClauseList;
                    } else {
                        let clauseListWithCurrentAuditType = lodash.cloneDeep(this.activeClauseList);
                        let currentClause = this.activeInactiveClauseList.filter(item => item == e.value)[0];
                        clauseListWithCurrentAuditType.push(currentClause);
                        e.editorOptions.dataSource = clauseListWithCurrentAuditType;
                    }
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index = this.partGroupClauseCodeRelationListData.indexOf(e.data);
            console.log(`domain.recordEdited: ${JSON.stringify(this.domain.recordEdited)} e.key: ${JSON.stringify(e.key)} selectedRelationKey: ${JSON.stringify(this.selectedRelationKey)} e.key != selectedRelationKey: ${JSON.stringify(e.key != this.selectedRelationKey)}`);
            if ((this.domain.recordEdited && e.key != this.selectedRelationKey) || this.selectedRelationKey.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.domain.recordEditing) {
                this.selectedRelationKey = e.key;
                this.domain.recordIsEdited();
            }
            e.newData.clauseCode = e.newData.clauseCode ? e.newData.clauseCode.toUpperCase() : null;
            this.clauseCode = e.newData.clauseCode;
        };
        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            e.component.selectRowsByIndexes([e.rowIndex]);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowKeys.length > 0) {
                if (!this.domain.recordEdited) {
                    this.selectedRelationKey = e.selectedRowKeys[0];
                    this.clauseCode = e.selectedRowsData[0].clauseCode;
                }
                e.component.byKey(e.selectedRowKeys[0]).then(keyData => {
                    let memoRequestDto = {
                        "moduleType":   "RI",
                        "rStatus":      "A",
                        "mtsn":         keyData.clauseMtsn,
                        "businessUnit": keyData.businessUnit
                    };
                    if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                        this.partGroupClauseCodeRelationService.getMemoText(memoRequestDto)
                            .subscribe(data => {
                                this.clauseCodeCommentsModel = data.memoHtml;
                            });
                    } else {
                        this.clauseCodeCommentsModel = "";
                    }
                    this.clauseCodeAttachmentSettings.attachmentGrp = keyData.attachmentGrp;
                    this.setupAttachBars(this.clauseCodeAttachmentSettings);
                });
            } else {
                if (!this.domain.recordEdited) {
                    this.selectedRelationKey = null;
                    this.clauseCode = null;
                }
                this.clauseCodeCommentsModel = "";
                this.clauseCodeAttachmentSettings.attachmentGrp = 0;
                this.setupAttachBars(this.clauseCodeAttachmentSettings);
            }
        };
        gridConfig.onRowRemoved = (e) => {
            this.domain.recordEdited = false;
            this.domain.saveDataDisable = true;
            this.selectedRelationKey = null;
            this.clauseCode = null;
            this.deleteRelation(e.data);
        };
        gridConfig.stateStoring = this.partGroupClauseCodeRelationGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.partGroupClauseCodeRelationGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadPartGroupClauseCodeRelationList() {
        this.screenIsViewOnly = false;
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.MDfrmCommodity953.accessType == "V" ) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup ) {
            let params: PartGroupClauseCodeRelationListRequestDTO = {
                "partGroup":    this.domain.currentSelectedRecord.partGroup,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            };
            this.partGroupClauseCodeRelationService.listPartGroupClauseCodeRelations( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.relationList ) {
                        this.partGroupClauseCodeRelationListData = data.relationList;
                        this.updateActiveInactiveClauseList();
                    } else {
                        this.partGroupClauseCodeRelationListData = [];
                    }
                    this.originalClauseCodeRelationData = lodash.cloneDeep(this.partGroupClauseCodeRelationListData );
                    this.partGroupClauseCodeRelationDataGrid.getGridInstance(this.partGroupClauseCodeRelationListGridContainer).refresh();
                }
            } );
        }
    }

    createNewRelation () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup) {
            let entry = {
                "partGroup":    this.domain.currentSelectedRecord.partGroup,
                "clauseCode":   '',
                "businessUnit": this.userData.businessUnit
            };
            this.partGroupClauseCodeRelationListData.push(entry);
            this.selectedRelationKey = entry;
            this.newRelation = true;
            this.clauseCode = null;
            this.domain.recordIsEdited();
        }
    }

    triggerSaveRelation () {
        if ( this.domain.recordEdited ) {
            let dataGrid = this.partGroupClauseCodeRelationDataGrid.getGridInstance(this.partGroupClauseCodeRelationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params: ClauseCodeListRequestDTO = {
                    "businessUnit": this.userData.businessUnit
                };
                this.partGroupClauseCodeRelationService.listClauseCodes(params).subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK)
                    } else {
                        let found = false;
                        for (let clauseCodeEntry of data.clauseCodeList) {
                            if (clauseCodeEntry.clauseCode === keyData.clauseCode) {
                                let count = 0;
                                for (let relation of this.partGroupClauseCodeRelationListData) {
                                    if (relation.clauseCode === keyData.clauseCode) {
                                        count++;
                                    }
                                }
                                if (count === 1) {
                                    let origBusinessUnit = keyData.origBusinessUnit;
                                    if (!origBusinessUnit) {
                                        origBusinessUnit = clauseCodeEntry.businessUnit;
                                    }
                                    this.saveData(origBusinessUnit);
                                } else if (count > 1) {
                                    this.warningMessage = this.vari[0].DUPLICATE_CLAUSE_CODE_RELATION;
                                    let clickOkAction = () => {
                                        let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                        dataGrid.editCell(rowIndex, "clauseCode");
                                    };
                                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK)
                                }
                                found = true;
                                break;
                            }
                        }
                        if (!found) {
                            this.warningMessage = this.vari[0].INVALID_CLAUSE_CODE;
                            let clickOkAction = () => {
                                let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                dataGrid.editCell(rowIndex, "clauseCode");
                            };
                            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK)
                        }
                    }
                });
            });
        }
    }

    saveData(origBusinessUnit?) {
        if ( this.domain.recordEdited && this.clauseCode ) {
            let params: PartGroupClauseCodeRelationUpdateRequestDTO = {
                "isNew":            this.newRelation,
                "isUpdate":         !this.newRelation,
                "isDelete":         false,
                "partGroup":        this.domain.currentSelectedRecord.partGroup,
                "clauseCode":       this.clauseCode,
                "businessUnit":     this.userData.businessUnit,
                "origBusinessUnit": origBusinessUnit
            };
            this.partGroupClauseCodeRelationService.saveUpdatePartGroupClauseCodeRelation(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.recordEdited = false;
                    this.domain.saveDataDisable = true;
                    this.selectedRelationKey = null;
                    this.newRelation = false;
                    this.clauseCode = null;
                    this.loadPartGroupClauseCodeRelationList();
                }
            });
        }
    }

    triggerDeleteRelation () {
        if (!this.domain.recordEdited && this.clauseCode) {
            let dataGrid = this.partGroupClauseCodeRelationDataGrid.getGridInstance(this.partGroupClauseCodeRelationListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (selectedRows && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup) {
                // TODO: Fix hlog usage - $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();
                lodash.forEach( rowKeys, ( row, key ) => {
                    // TODO: Fix hlog usage - $log.info( 'clickDelete row', row );
                    let rIndex = GridHelper.gridGetRowIndexByKey( dataGrid, row );
                    dataGrid.deleteRow(rIndex);
                } );
            }
        }
    }

    deleteRelation (record) {
        if (!this.domain.recordEdited && record.clauseCode) {
            let params = {
                "isNew":        false,
                "isUpdate":     false,
                "isDelete":     true,
                "partGroup":    this.domain.currentSelectedRecord.partGroup,
                "clauseCode":   record.clauseCode,
                "businessUnit": record.businessUnit
            };
            this.partGroupClauseCodeRelationService.saveUpdatePartGroupClauseCodeRelation(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadPartGroupClauseCodeRelationList();
                }
            });
        }
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.partGroupClauseCodeRelationListData = lodash.cloneDeep(this.originalClauseCodeRelationData);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        this.selectedRelationKey = null;
        this.newRelation = false;
        let dataGrid = this.partGroupClauseCodeRelationDataGrid.getGridInstance( this.partGroupClauseCodeRelationListGridContainer );
        dataGrid.refresh();
    }

    getPartGroupClauseCodeRelationGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'clauseCode',
                "caption":      lang.CLAUSE_ID
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'clauseDesc',
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.clauseCodeNotesContainer, editorConfig);
    }

    updateActiveInactiveClauseList() {
        let list = lodash.cloneDeep(this.activeClauseList);
        list = list.concat(this.partGroupClauseCodeRelationListData.map(item => item.clauseCode));
        this.activeInactiveClauseList = list.filter((item, index) => {
            return list.indexOf(item) == index;
        });
    }
    
    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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
}// Missing CommonModule export
