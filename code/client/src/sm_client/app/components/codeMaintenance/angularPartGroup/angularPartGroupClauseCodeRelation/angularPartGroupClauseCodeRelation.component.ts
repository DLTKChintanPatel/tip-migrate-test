import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { AngularPartGroupDomain } from "../angularPartGroup.domain";
import { AngularPartGroupClauseCodeRelationService } from "./angularPartGroupClauseCodeRelation.service";
import { AngularPartGroupCommonController } from "../angularPartGroupCommon.controller";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { MESSAGE_DIALOG_BOX } from "../../../common/enums-angular";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { PurchasingDetailClauseListRequestDTO } from "src/sm_client/app/common/dataservice/dto/purchasingDetailClauseListRequestDTO.model";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { TipGridColumn, TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import lodash from "lodash";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { PartGroupClauseCodeRelationListRequestDTO } from "src/sm_client/app/common/dataservice/dto/partGroupClauseCodeRelationListRequestDTO.model";
import { ClauseCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/clauseCodeListRequestDTO.model";
import { PartGroupClauseCodeRelationUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/partGroupClauseCodeRelationUpdateRequestDTO.model";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { PartGroupClauseCodeRelationDTO } from "src/sm_client/app/common/dataservice/dto/partGroupClauseCodeRelationDTO.model";

@Component({
    selector: 'angular-part-group-clause-code-relation',
    templateUrl: './angularPartGroupClauseCodeRelation.html',
})

export class AngularPartGroupClauseCodeRelation extends AngularPartGroupCommonController implements OnInit, OnDestroy, AfterViewInit{
    angularPartGroupClauseCodeRelationService: AngularPartGroupClauseCodeRelationService;
    dataService: DataService;
    domain: AngularPartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    gridcanedit: boolean;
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

    constructor(angularPartGroupClauseCodeRelationService: AngularPartGroupClauseCodeRelationService, dataService: DataService, angularPartGroupDomain: AngularPartGroupDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("angularPartGroupClauseCodeRelation", dataService, uiRouter, angularPartGroupDomain, tipSharedService);
        this.angularPartGroupClauseCodeRelationService = angularPartGroupClauseCodeRelationService;
        this.dataService = dataService;
        this.domain = angularPartGroupDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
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
        this.partGroupClauseCodeRelationGridHelper = new GridHelper(this.dataService, this.partGroupClauseCodeRelationListGridContainer, this.partGroupClauseCodeRelationListGenericName, this.dataGrid.getGridInstance());
        this.partGroupClauseCodeRelationDataGrid = this.dataGrid;
        this.setEditorConfig();
    }

    ngOnInit(): void {
        super.onInit();
        this.partGroupClauseCodeRelationListGridContainer = this.enums.PART_GROUP_CLAUSE_CODE_RELATION_LIST_GRID_CONTAINER;
        this.partGroupClauseCodeRelationListGenericName = this.enums.PART_GROUP_CLAUSE_CODE_RELATION_LIST_GENERIC_NAME;
        this.loadData();
        this.subscribeToEventQueueService(this.domain,  'LANGUAGE_READY', () => {
            this.vari = this.dataService.returnLanguage();
        } );
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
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
        // this.subscribeToEventQueueService(this.domain, '$stateChangeStart', function ( event ) {
        //     if ( this.domain.recordEdited ) {
        //         event.preventDefault();
        //         this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        //         angular.element('#partGroupClauseCodeRelationWarningModal').modal('show');
        //     }
        //     // transitionTo() promise will be rejected with
        //     // a 'transition prevented' error
        // } );
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.loadPartGroupClauseCodeRelationList();
        } );
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.gridcanedit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup && !this.domain.viewOnly && this.domain.currentSelectedRecord.RStatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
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
        // this.getClauseList().then(() => {
        //     this.partGroupClauseCodeRelationListGridConfig = this.partGroupClauseCodeRelationSetGridConfig( this );
        // });
    }

    getClauseList() {
        let userData = this.dataService.getUser().getUserData();
        let params: PurchasingDetailClauseListRequestDTO = {
            "loginId":            userData.loginId,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "rStatus":            'A'
        };
        this.angularPartGroupClauseCodeRelationService.getPurchasingDetailClauseList(params).subscribe(data => {
            let message = data.length > 0 ?  data[0].message : ""; //$$ make sure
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
                this.partGroupClauseCodeRelationListGridConfig = this.partGroupClauseCodeRelationSetGridConfig(); //$$ make sure
            }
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
            "allowUpdating": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        // gridConfig.bindingOptions = {
        //     "dataSource":            'vm.results',
        //     "editing.allowUpdating": 'vm.gridcanedit'
        // };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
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
            $log.info('onEditorPreparing', e);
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
            $log.info('onEditingStart', e);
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
            $log.info('onCellClick', e);
            e.component.selectRowsByIndexes([e.rowIndex]);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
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
                        this.dataService.getMemo(memoRequestDto)
                            .then(data => {
                                this.clauseCodeCommentsModel = data.data.memoHtml;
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
            this.angularPartGroupClauseCodeRelationService.listPartGroupClauseCodeRelations( params ).subscribe( data =>{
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
                this.angularPartGroupClauseCodeRelationService.listClauseCodes(params).subscribe(data => {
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
            this.angularPartGroupClauseCodeRelationService.saveUpdatePartGroupClauseCodeRelation(params).subscribe(data => {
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
                $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();
                lodash.forEach( rowKeys, ( row, key ) => {
                    $log.info( 'clickDelete row', row );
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
            this.angularPartGroupClauseCodeRelationService.saveUpdatePartGroupClauseCodeRelation(params).subscribe(data => {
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
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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
}