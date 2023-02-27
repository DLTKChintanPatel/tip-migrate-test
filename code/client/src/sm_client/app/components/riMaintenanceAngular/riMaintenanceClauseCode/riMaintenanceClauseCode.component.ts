// LINT_TAG 22C7FAA9AD2DFBEA69B00753BE61443D35099C75D13FC39875A020220C1CA93D
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import $log from 'hlog';
import lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';

import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RiMaintenanceDomain } from '../riMaintenance.domain';
import { ReceivingMaintenanceService } from '../riMaintenance.service';
import { RiMaintenanceCommonController } from '../riMaintenanceCommon.controller';
import { RiMaintenanceClauseCodeService } from './riMaintenanceClauseCode.service';
@Component({
	selector: 'ri-maintenance-clause-code',
	templateUrl: './riMaintenanceClauseCode.html'
  })
export class RiMaintenanceClauseCodeComponent extends RiMaintenanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    firstLoad: boolean;
    queryButton:boolean;
    riMaintenanceClauseCodeListGridContainer: string;
    riMaintenanceClauseCodeListGenericName: string;
    riMaintenanceClauseCodeListData:any[];
    new:boolean;
    selectedKey:any;
    clauseCode:any;
    gcommCodeToClauseRelPk:number;
    clickOkAction:any;
    clauseCodeAttachmentSettings:TipAttachmentSettings;
    currentClauseCodeIndex:number;
    currentSelectedClauseCode:any;
    riMaintenanceClauseCodeData:any;
    clauseCodeCommentsModel:string;
    currentClauseCodeGridResults:any;
    originalClauseCodeData:any;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild("clauseCodeToolbar") clauseCodeAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("clauseCodeNotesContainer") clauseCodeHtmlEditor: DxHtmlEditorComponent;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<any>;
    riMaintenanceClauseCodeListGridConfig: TipGridConfig<any>;
    
    constructor(public riMaintenanceClauseCodeService: RiMaintenanceClauseCodeService, public receivingInspectionService: ReceivingMaintenanceService,public riMaintenanceDomain:RiMaintenanceDomain,public  tipSharedService:TipSharedService) {
        super("riMaintenanceClauseCode", receivingInspectionService, riMaintenanceDomain, tipSharedService);
        this.domain = riMaintenanceDomain;
    }
    ngOnInit(): void {
       super.onInit();
      
       this.warningMessage = "";
       this.firstLoad = false;
       this.queryButton = false;
       this.riMaintenanceClauseCodeListGridContainer = this.enums.RI_MAINTENANCE_CLAUSE_CODE_LIST_GRID_CONTAINER;
       this.riMaintenanceClauseCodeListGenericName = this.enums.RI_MAINTENANCE_CLAUSE_CODE_LIST_GENERIC_NAME;
       this.riMaintenanceClauseCodeListData = [];
       this.new = false;
       this.selectedKey = null;
       this.clauseCode = null;
       this.gcommCodeToClauseRelPk = 0;
       this.clickOkAction = null;

       this.createMapSource();

       //this.loadData();
       let self_ = this;
       
       this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
           self_.vari = this.tipSharedService.dataService.returnLanguage();
       });
      
       this.subscribeToEventQueueService(this.domain, "RI_MAINTENANCE_RECORD_CHANGED", (event) => {
           this.loadRiMaintenanceClauseCodeList();
       });
       super.activate();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        //this.initializeAttachment();
       // this.getEditorConfig();
        this.gridHelper = new GridHelper(this.dataService, this.riMaintenanceClauseCodeListGridContainer, this.riMaintenanceClauseCodeListGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalClauseCodeGridData.bind(this.domain),
            this.domain.getCurrentClauseCodeGridResults.bind(this.domain),
            this.domain.getCurrentClauseCodeRecord.bind(this.domain),
            this.domain.getCurrentClauseCodeRecordIndex.bind(this.domain),
            this.domain.setCurrentClauseCodeGridResults.bind(this.domain),
            this.domain.setCurrentClauseCodeRecord.bind(this.domain),
            this.domain.setCurrentClauseCodeRecordIndex.bind(this.domain),
        );
        this.loadRiMaintenanceClauseCodeList();
        this.riMaintenanceClauseCodeListGridConfig = this.riMaintenanceClauseCodeSetGridConfig( this );
    }

    createMapSource () {
        // this.mapSource = new DevExpress.data.DataSource({
        //     "store":    this.riMaintenanceClauseCodeListData,
        //     "paginate": false
        // });
    }

    initializeAttachment () {
        this.clauseCodeAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.clauseCodeAttachmentSettings);
        this.domain.allAttachmentBarComponent= [ this.clauseCodeAttachmentComponent ];
    }

    riMaintenanceClauseCodeSetGridConfig ( self ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riMaintenanceClauseCodeListGridContainer); ;
        gridConfig.columns = this.getRiMaintenanceClauseCodeGridColumns( this.vari[0] );
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
       
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        //     let dataGrid = getGridInstance(this.riMaintenanceClauseCodeListGridContainer);
        if (this.riMaintenanceClauseCodeListData.length > 0) {
            this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this),
            })
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.setClauseCodeAfterSorting.bind(this),
            });
        }
        //     if (this.riMaintenanceClauseCodeListData.length > 0) {
        //         let filter = dataGrid.getCombinedFilter();
        //         $log.info('filter', filter);
        //         let sortOptions = dataGrid.getDataSource().sort();

        //         let lastSelectedRow = this.currentSelectedClauseCode;
        //         let keys = dataGrid.getSelectedRowKeys();
        //         if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
        //             e.component.selectRowsByIndexes(0);
        //             this.riMaintenanceClauseCodeData = e.component.getSelectedRowsData()[0];
        //             if (this.riMaintenanceClauseCodeData) {
        //                 this.currentSelectedClauseCode = this.riMaintenanceClauseCodeData;
        //             }
        //         } else if (lastSelectedRow) {
        //             this.changeSelectedRow();
        //         }

        //         this.mapSource.filter(filter ? filter : null);
        //         this.mapSource.sort(sortOptions ? sortOptions : null);

        //         this.currentClauseCodeGridResults = this.mapSource.store()._array;

        //         if (filter || sortOptions) {
        //             this.mapSource.load()
        //                 .done((items) => {
        //                     $log.info('My filtered datasource', items);
        //                     this.currentClauseCodeGridResults = items;
        //                     if (!this.firstLoad) {
        //                         this.setClauseCode(this.currentClauseCodeGridResults[0]);
        //                     } else {
        //                         this.firstLoad = false;
        //                     }
        //                 });
        //         }
        //     }
         };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setClauseCode(e.data);
                this.currentClauseCodeIndex = e.rowIndex;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowKeys.length > 0) {
                e.component.byKey(e.selectedRowKeys[0]).then(keyData => {
                    this.loadComment(keyData);
                });
            } else {
                this.clauseCodeCommentsModel = "";
                this.clauseCodeAttachmentSettings.attachmentGrp = 0;
                this.setupAttachBars(this.clauseCodeAttachmentSettings);
            }
        };
        // gridConfig.stateStoring = initGridStateStoring( self, self.riMaintenanceClauseCodeListGridContainer, self.riMaintenanceClauseCodeListGenericName );
        // gridConfig.onToolbarPreparing = ( e ) => {
        //     getToolBarConfig( e, self, self.riMaintenanceClauseCodeListGridContainer, self.riMaintenanceClauseCodeListGenericName, self.gridConfigList, self.vari[0]);
        // };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(this.currentSelectedClauseCode, false);
    }

    allowFirst() {
        return this.currentClauseCodeIndex != 0 && this.riMaintenanceClauseCodeListData.length;
    }

    allowPrev() {
        return this.currentClauseCodeIndex != 0 && this.riMaintenanceClauseCodeListData.length;
    }

    allowNext() {
        return this.currentClauseCodeIndex != this.riMaintenanceClauseCodeListData.length - 1 && this.riMaintenanceClauseCodeListData.length;
    }

    allowLast() {
        return this.currentClauseCodeIndex != this.riMaintenanceClauseCodeListData.length - 1 && this.riMaintenanceClauseCodeListData.length;
    }

    prevRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1 && this.currentClauseCodeIndex > 0) {
            this.currentClauseCodeIndex--;
            this.setClauseCode(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }
    setClauseCodeAfterSorting(){
        this.setClauseCode(this.currentClauseCodeGridResults[0]);
    }
    nextRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1 && this.currentClauseCodeIndex < this.currentClauseCodeGridResults.length - 1) {
            this.currentClauseCodeIndex++;
            this.setClauseCode(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    firstRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1) {
            this.currentClauseCodeIndex = 0;
            this.setClauseCode(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    lastRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1) {
            this.currentClauseCodeIndex = this.currentClauseCodeGridResults.length - 1;
            this.setClauseCode(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    setClauseCode(record) {
        this.currentSelectedClauseCode = record;
        if (record) {
            this.loadComment(record);
            this.changeSelectedRow();
        } else {
            this.clauseCodeCommentsModel = "";
            this.clauseCodeAttachmentSettings.attachmentGrp = 0;
            this.setupAttachBars(this.clauseCodeAttachmentSettings);
        }
    }

    loadComment(keyData) {
        let memoRequestDto = {
            "moduleType":   "NC",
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
    }

    loadRiMaintenanceClauseCodeList () {
        if ( this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.commRefNum ) {
            let params = {
                "commRefNum":   this.domain.modifiedRiIdentRec.riRecord.commRefNum,
                "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            };
            this.listRiMaintenanceClauseCodes( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    // angular.element( "#riMaintenanceClauseCodeWarningModal" ).modal( "show" );
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    this.currentClauseCodeIndex = 0;
                    if ( data.relationList ) {
                        this.riMaintenanceClauseCodeListData = data.relationList;
                        //this.createMapSource();
                        this.setClauseCode(this.riMaintenanceClauseCodeListData[0]);
                    } else {
                        this.riMaintenanceClauseCodeListData = [];
                       // this.createMapSource();
                        this.setClauseCode(null);
                    }
                    this.originalClauseCodeData = lodash.cloneDeep( this.riMaintenanceClauseCodeListData );
                    this.dataGrid.getGridInstance().refresh();
                }
            } );
        }
    }

    warningModalOkClick() {
        let action = this.clickOkAction;
        this.clickOkAction = null;
        if (action) {
            action();
        }
    }

    listRiMaintenanceClauseCodes(params) {
        return this.dataService.listCommodityCodeClauseCodeRelations(params).then(result => result.data);
    }

    getRiMaintenanceClauseCodeGridColumns(lang:  Map<string, string>) {
        let columns: TipGridColumn[] =[ 
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'clauseCode',
                "caption":      lang["CLAUSE_ID"]
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'clauseDesc',
                "caption":      lang["DESCRIPTION"],
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        //editorConfig.readOnly = 'true';
        // editorConfig.bindingOptions = {
        //     "value":    'vm.clauseCodeCommentsModel',
        //     "readOnly": 'true',
        //     "disabled": 'false'
        // };
       
       setHtmlConfigToComponent(this.clauseCodeHtmlEditor, editorConfig);
    }
}


