import { ChangeDetectionStrategy, Component, computed, effect, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CommodityCodeClauseCodeRelationService } from './commodityCodeClauseCodeRelation.service';
import { CommodityCodeDomain } from '../commodityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import * as lodash from 'lodash';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GClauseCode } from 'src/sm_client/app/common/dataservice/domain/gClauseCode.model';
import { CommCodeClauseCodeRelationDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeClauseCodeRelationDTO.model';
import { CommCodeClauseCodeRelationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeClauseCodeRelationUpdateRequestDTO.model';
import { ClauseCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/clauseCodeListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { CommCodeClauseCodeRelationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeClauseCodeRelationListRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'commodity-code-form-view',
    templateUrl: './commodityCodeClauseCodeRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipAttributeDirectivesModule
    ]
})
export class CommodityCodeClauseCodeRelation extends BaseComponentController implements OnInit, OnDestroy {
    commodityCodeClauseCodeRelationService: CommodityCodeClauseCodeRelationService;
    angularDataService: AngularDataService;
    domain: CommodityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    clauseList = signal<GClauseCode[]>([]);
    clauseListMap = computed(() => {
        const map = new Map<string, GClauseCode>();
        const list = this.clauseList();
        if (list && list.length > 0) {
            list.forEach(clause => {
                map.set(clause.clauseCode, clause);
            });
        }
        return map;
    });
    commodityCodeClauseCodeRelationListData = signal<CommCodeClauseCodeRelationDTO[]>([]);
    originalClauseCodeRelationData = signal<CommCodeClauseCodeRelationDTO[]>([]);
    selectedRelationKey = signal<CommCodeClauseCodeRelationDTO>({});
    newRelation: boolean;
    clauseCode: string;
    gcommCodeToClauseRelPk: number;
    clauseCodeAttachmentSettings = signal<TipAttachmentSettings>({
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
    });
    memoLoading: boolean;
    memoText = signal<string>("");
    memoTextEdited: boolean;
    relationDataEdit = signal<boolean>(false);
    gridCanEdit: boolean;
    currentSelectedRecord = signal<GCommCode>({});
    screenIsViewOnly = computed(() => {
        return this.domain.viewOnly ||
                !this.currentSelectedRecord() ||
                this.currentSelectedRecord().RStatus == "I" ||
                (this.currentSelectedRecord().businessUnit != null && this.currentSelectedRecord().businessUnit != this.userData.businessUnit) ||
                this.userData.menuAccessMap.MDfrmCommodity953.accessType == "V";
    });

    gridListContainer: string;
    gridListGenericName: string;
    gridListHelper: GridHelper;
    gridListConfig = signal<TipGridConfig<CommCodeClauseCodeRelationDTO>>({} as TipGridConfig<CommCodeClauseCodeRelationDTO>);

    dataGrid = viewChild<GridComponent>(GridComponent);
    clauseCodeAttachmentBar = viewChild<TipAttachmentBarComponent>("clauseCodeAttachment");
    clauseCodeHtmlEditorComponent = viewChild<DxHtmlEditorComponent>("clauseCodeHtmlEditor");

    constructor(commodityCodeClauseCodeRelationService: CommodityCodeClauseCodeRelationService, angularDataService: AngularDataService,
        commodityCodeDomain: CommodityCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("commodityCodeClauseCodeRelation", angularDataService, navigationService, commodityCodeDomain, tipSharedService, router);

        this.commodityCodeClauseCodeRelationService = commodityCodeClauseCodeRelationService;
        this.domain = commodityCodeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.COMMODITY_CODE_CLAUSE_CODE_RELATION_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.COMMODITY_CODE_CLAUSE_CODE_RELATION_LIST_GENERIC_NAME;

        // ✨ Effect: Auto-update grid config when clauseList changes
        effect(() => {
            const list = this.clauseList();
            // Rebuild grid config whenever clauseList changes (even if empty)
            this.gridListConfig.set(this.commodityCodeClauseCodeRelationSetGridConfig());
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.currentSelectedRecord.set(this.domain.currentSelectedRecord);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadData();
            this.currentSelectedRecord.set(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.cancelData();
            this.currentSelectedRecord.set(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveData();
            this.currentSelectedRecord.set(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridListHelper = new GridHelper(this.angularDataService, this.gridListContainer,
            this.gridListGenericName, this.dataGrid().getGridInstance());

        this.getEditorConfig();
        this.loadData();
    }

    showOkWarning(message: string) {
        return this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
    }

    loadData () {
        this.gridCanEdit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum && !this.domain.viewOnly && this.domain.currentSelectedRecord.RStatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.clauseCodeAttachmentSettings.set({
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        //this.setScreenIsViewOnly();
        this.setupAttachBars(this.clauseCodeAttachmentSettings());
        this.getClauseList();
        this.loadCommodityCodeClauseCodeRelationList();
    }

    getClauseList() {
        let params : ClauseCodeListRequestDTO = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "rStatus":      'A'
        };
        this.commodityCodeClauseCodeRelationService.listClauseCodes(params).subscribe(data => {
            let message = data.message;

            if (message) {
                if (message.indexOf("exception") < 0) {
                    message = this.lang()[message];
                }
                this.showOkWarning(message);
            } else {
                this.clauseList.set(data.clauseCodeList || []);
            }
        });
    }


    loadCommodityCodeClauseCodeRelationList () {

        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum ) {
            let params : CommCodeClauseCodeRelationListRequestDTO = {
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            };
            this.commodityCodeClauseCodeRelationService.listCommodityCodeClauseCodeRelations( params ).subscribe( data =>{
                if ( data.message ) {
                  this.showOkWarning(data.message);
                } else {
                    if ( data.relationList ) {
                        this.commodityCodeClauseCodeRelationListData.set(data.relationList);
                    } else {
                        this.commodityCodeClauseCodeRelationListData.set([]);
                    }
                    this.originalClauseCodeRelationData.set(lodash.cloneDeep( this.commodityCodeClauseCodeRelationListData() ));
                }
            } );
        }
    }

    commodityCodeClauseCodeRelationSetGridConfig (  ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer)
        gridConfig.columns = this.commodityCodeClauseCodeRelationService.getListGridColumns( this.lang(), this.clauseList() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            let dataGrid = this.dataGrid().getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( [0] );
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow' && e.dataField == 'clauseCode') {
                e.editorOptions.maxLength = 20;
            }
        };

        gridConfig.onEditingStart = (e) => {
            if ((this.domain.recordEdited && e.key != this.selectedRelationKey()) || (this.selectedRelationKey().businessUnit != this.userData.businessUnit)) {
                e.cancel = true;
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.domain.recordEdited) {
                this.selectedRelationKey.set(e.key);
                this.setRelationDataEdit(true);
            }
            e.newData.clauseCode = e.newData.clauseCode ? e.newData.clauseCode.toUpperCase() : null;
            let clause = this.clauseListMap().get(e.newData.clauseCode);
            e.newData.origBusinessUnit = clause.businessUnit;
            e.newData.clauseMtsn = clause.clauseMtsn;
            e.newData.attachmentGrp = clause.attachmentGrp;
            this.loadMemoAndAttachment(clause.clauseMtsn, clause.attachmentGrp, clause.businessUnit);
            this.clauseCode = e.newData.clauseCode;
            this.gcommCodeToClauseRelPk = e.oldData.gcommCodeToClauseRelPk;
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([e.rowIndex]);
            if (this.screenIsViewOnly()) {
            e.component.columnOption("clauseCode", "allowEditing", false);
        } else {
            e.component.columnOption("clauseCode", "allowEditing", true);
        }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            if (e.selectedRowKeys.length > 0) {
                if (!this.domain.recordEdited) {
                    this.selectedRelationKey.set(e.selectedRowKeys[0]);
                    this.clauseCode = e.selectedRowsData[0].clauseCode;
                    this.gcommCodeToClauseRelPk = e.selectedRowsData[0].gcommCodeToClauseRelPk;
                } else if (this.selectedRelationKey()) {
                    e.component.selectRows([this.selectedRelationKey()], false);
                }
                e.component.byKey(e.selectedRowKeys[0]).then(keyData => {
                    this.loadMemoAndAttachment(keyData.clauseMtsn, keyData.attachmentGrp, keyData.origBusinessUnit);
                });
            } else {
                if (!this.domain.recordEdited) {
                    this.selectedRelationKey.set({});
                    this.clauseCode = "";
                    this.gcommCodeToClauseRelPk = 0;
                }
                this.memoText.set("");
                this.clauseCodeAttachmentSettings.update(settings => ({...settings, attachmentGrp : 0}));
            }
        };

        return gridConfig;
    }

    createNewRelation () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum) {
            let entry : CommCodeClauseCodeRelationDTO = {
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "clauseCode":   '',
                "businessUnit": this.userData.businessUnit
            };
            this.commodityCodeClauseCodeRelationListData.update(list => [...list, entry]);
            this.selectedRelationKey.set(entry);
            this.setRelationDataEdit(true);
            this.newRelation = true;
            this.clauseCode = null;
            this.gcommCodeToClauseRelPk = 0;
            let dataGrid = this.dataGrid().getGridInstance();
            dataGrid.selectRows([entry], false);
            dataGrid.refresh();
        }
    }

    loadMemoAndAttachment(mtsn: number, attachmentGrp: number, businessUnit: string) {
        let memoRequestDto : MemoRequestDTO = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": businessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.commodityCodeClauseCodeRelationService.getMemo(memoRequestDto)
                .subscribe(data => {
                    this.setCommentsElement(data.memoHtml);
                });
        } else {
            this.setCommentsElement("");
        }
        this.clauseCodeAttachmentSettings.update(settings => ({
            ...settings,
            attachmentGrp : attachmentGrp,
            businessUnit: businessUnit
        }));
    }

    setCommentsElement(memoHtml: string) {
        this.memoLoading = true;
        this.memoText.set(memoHtml);
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    triggerSaveRelation () {
        if ( this.domain.recordEdited ) {
            let dataGrid = this.dataGrid().getGridInstance();
            dataGrid.byKey(this.selectedRelationKey()).then(keyData => {
                let params : ClauseCodeListRequestDTO = {
                    "businessUnit": this.userData.businessUnit,
                    "RStatus":      'A'
                };
                this.commodityCodeClauseCodeRelationService.listClauseCodes(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.showOkWarning(warningMessage);
                    } else {
                        let found = false;
                        for (let clauseCodeEntry of data.clauseCodeList) {
                            if (clauseCodeEntry.clauseCode === keyData.clauseCode) {
                                let count = 0;
                                for (let relation of this.commodityCodeClauseCodeRelationListData()) {
                                    if (relation.clauseCode === keyData.clauseCode) {
                                        count++;
                                    }
                                }
                                if (count === 1) {
                                    let origBusinessUnit = keyData.origBusinessUnit;
                                    if (!origBusinessUnit) {
                                        origBusinessUnit = clauseCodeEntry.businessUnit;
                                    }
                                    this.clauseCode = keyData.clauseCode;
                                    this.saveData(origBusinessUnit);
                                } else if (count > 1) {
                                    let warningMessage = this.lang().DUPLICATE_CLAUSE_CODE_RELATION;
                                    let clickOkAction = () => {
                                        let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey());
                                        dataGrid.editCell(rowIndex, "clauseCode");
                                    };
                                    this.showOkWarning(warningMessage);
                                }
                                found = true;
                                break;
                            }
                        }
                        if (!found) {
                            let warningMessage = this.lang().INVALID_CLAUSE_CODE;
                            let clickOkAction = () => {
                                let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey());
                                dataGrid.editCell(rowIndex, "clauseCode");
                            };
                            this.showOkWarning(warningMessage);
                        }
                    }
                });
            });
        }
    }

    saveData (origBusinessUnit?: string) {
        if ( this.domain.recordEdited && this.clauseCode ) {
            let params : CommCodeClauseCodeRelationUpdateRequestDTO = {
                "isNew":                  this.newRelation,
                "isUpdate":               !this.newRelation,
                "isDelete":               false,
                "commRefNum":             this.domain.currentSelectedRecord.commRefNum,
                "gcommCodeToClauseRelPk": this.gcommCodeToClauseRelPk,
                "clauseCode":             this.clauseCode,
                "businessUnit":           this.userData.businessUnit,
                "origBusinessUnit":       origBusinessUnit ? origBusinessUnit : this.selectedRelationKey().origBusinessUnit
            };
            this.commodityCodeClauseCodeRelationService.saveUpdateCommodityCodeClauseCodeRelation(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.showOkWarning(warningMessage);
                } else {
                    this.setRelationDataEdit(false);
                    this.selectedRelationKey.set({});
                    this.newRelation = false;
                    this.clauseCode = "";
                    this.gcommCodeToClauseRelPk = 0;
                    this.loadCommodityCodeClauseCodeRelationList();
                }
            });
        }
    }

    triggerDeleteRelation() {
        let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if(response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        })
    }

    deleteRelation () {
        if (!this.domain.recordEdited && this.selectedRelationKey().clauseCode) {
            let params : CommCodeClauseCodeRelationUpdateRequestDTO = {
                "isNew":        false,
                "isUpdate":     false,
                "isDelete":     true,
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "clauseCode":   this.selectedRelationKey().clauseCode,
                "businessUnit": this.selectedRelationKey().businessUnit
            };
            this.commodityCodeClauseCodeRelationService.saveUpdateCommodityCodeClauseCodeRelation(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.showOkWarning(warningMessage);
                } else {
                    this.setRelationDataEdit(false);
                    this.selectedRelationKey.set({});
                    this.clauseCode = "";
                    this.gcommCodeToClauseRelPk = 0;
                    this.loadCommodityCodeClauseCodeRelationList();
                }
            });
        }
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.commodityCodeClauseCodeRelationListData.set(lodash.cloneDeep(this.originalClauseCodeRelationData()));
        this.setRelationDataEdit(false);
        this.selectedRelationKey.set(null);
        this.newRelation = false;
        let dataGrid = this.dataGrid().getGridInstance( );
        dataGrid.refresh();
    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let quillInstane = e.component.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if (!this.memoLoading) {
                        this.commentsUpdated();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.clauseCodeHtmlEditorComponent(), editorConfig);
    }

    commentsUpdated() {
        this.memoTextEdited = true;
    }

    setRelationDataEdit(flag: boolean) {
        this.relationDataEdit.set(flag);
        this.domain.recordEdited = flag;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.relationDataEdit() && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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

