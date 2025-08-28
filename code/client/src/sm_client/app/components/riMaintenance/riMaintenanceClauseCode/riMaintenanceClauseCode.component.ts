// LINT_TAG 22C7FAA9AD2DFBEA69B00753BE61443D35099C75D13FC39875A020220C1CA93D
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import DataSource from 'devextreme/data/data_source';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { CommCodeClauseCodeRelationDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeClauseCodeRelationDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RiMaintenanceDomain } from '../riMaintenance.domain';
import { ReceivingMaintenanceService } from '../riMaintenance.service';
import { RiMaintenanceCommonController } from '../riMaintenanceCommon.controller';
import { RiMaintenanceClauseCodeService } from './riMaintenanceClauseCode.service';
@Component({
	selector: 'ri-maintenance-clause-code',
	templateUrl: './riMaintenanceClauseCode.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,        GridComponent,        FormsModule,
        TipAttachmentBarComponent
    ],  })
export class RiMaintenanceClauseCodeComponent extends RiMaintenanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    firstLoad: boolean;
    queryButton:boolean;
    riMaintenanceClauseCodeListGridContainer: string;
    riMaintenanceClauseCodeListGenericName: string;
    new:boolean;
    selectedKey:any;
    clauseCode:any;
    gcommCodeToClauseRelPk:number;
    clickOkAction:any;
    clauseCodeAttachmentSettings:TipAttachmentSettings;
    riMaintenanceClauseCodeData:any;
    clauseCodeCommentsModel:string;
    originalClauseCodeData:any;
    mapSource: DataSource;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild("clauseCodeToolbar") clauseCodeAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("clauseCodeNotes") clauseCodeHtmlEditor: DxHtmlEditorComponent;
    gridHelper: GridHelper;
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
       this.riMaintenanceClauseCodeListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_MAINTENANCE_CLAUSE_CODE_LIST_GRID_CONTAINER;
       this.riMaintenanceClauseCodeListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_MAINTENANCE_CLAUSE_CODE_LIST_GENERIC_NAME;
       this.domain.riMaintenanceClauseCodeListData = [];
       this.new = false;
       this.selectedKey = null;
       this.clauseCode = null;
       this.gcommCodeToClauseRelPk = 0;
       this.clickOkAction = null;

      // this.createMapSource();

       //this.loadData();
       let self_ = this;
       
       this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
           self_.vari = this.tipSharedService.angularDataService.returnLanguage();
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
        this.initializeAttachment();
        this.getEditorConfig();
        this.gridHelper = new GridHelper(this.angularDataService, this.riMaintenanceClauseCodeListGridContainer, this.riMaintenanceClauseCodeListGenericName, this.dataGrid.getGridInstance());
        this.domain.gridDataSource = new TipGridDataSource(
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
        // this.mapSource = new DataSource ({
        //     "store":    this.domain.riMaintenanceClauseCodeListData.slice(),
        //     "paginate": false
        // });
        this.domain.gridDataSource.refreshMapSource();

    }

    initializeAttachment () {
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
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
        //     let dataGrid = getGridInstance(this.riMaintenanceClauseCodeListGridContainer);
        if (this.domain.riMaintenanceClauseCodeListData.length > 0) {
            this.domain.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this),
            })
            this.domain.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.setClauseCodeAfterSorting.bind(this),
            });
        }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setClauseCode(e.data);
                this.domain.currentClauseCodeIndex = e.rowIndex;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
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
    
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedClauseCode], false);
    }

    allowFirst() {
        return this.domain.currentClauseCodeIndex != 0 && this.domain.riMaintenanceClauseCodeListData.length;
    }

    allowPrev() {
        return this.domain.currentClauseCodeIndex != 0 && this.domain.riMaintenanceClauseCodeListData.length;
    }

    allowNext() {
        return this.domain.currentClauseCodeIndex != this.domain.riMaintenanceClauseCodeListData.length - 1 && this.domain.riMaintenanceClauseCodeListData.length;
    }

    allowLast() {
        return this.domain.currentClauseCodeIndex != this.domain.riMaintenanceClauseCodeListData.length - 1 && this.domain.riMaintenanceClauseCodeListData.length;
    }

    prevRecord() {
        if (this.domain.currentClauseCodeGridResults && this.domain.currentClauseCodeGridResults.length > 1 && this.domain.currentClauseCodeIndex > 0) {
            this.domain.currentClauseCodeIndex--;
            this.setClauseCode(this.domain.currentClauseCodeGridResults[this.domain.currentClauseCodeIndex]);
        }
    }
    setClauseCodeAfterSorting(){
        this.setClauseCode(this.domain.currentClauseCodeGridResults[0]);
    }
    nextRecord() {
        if (this.domain.currentClauseCodeGridResults && this.domain.currentClauseCodeGridResults.length > 1 && this.domain.currentClauseCodeIndex < this.domain.currentClauseCodeGridResults.length - 1) {
            this.domain.currentClauseCodeIndex++;
            this.setClauseCode(this.domain.currentClauseCodeGridResults[this.domain.currentClauseCodeIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentClauseCodeGridResults && this.domain.currentClauseCodeGridResults.length > 1) {
            this.domain.currentClauseCodeIndex = 0;
            this.setClauseCode(this.domain.currentClauseCodeGridResults[this.domain.currentClauseCodeIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentClauseCodeGridResults && this.domain.currentClauseCodeGridResults.length > 1) {
            this.domain.currentClauseCodeIndex = this.domain.currentClauseCodeGridResults.length - 1;
            this.setClauseCode(this.domain.currentClauseCodeGridResults[this.domain.currentClauseCodeIndex]);
        }
    }

    setClauseCode(record) {
        this.domain.currentSelectedClauseCode = record;
        if (record) {
            this.loadComment(record);
            this.changeSelectedRow();
        } else {
            this.clauseCodeCommentsModel = "";
            this.clauseCodeAttachmentSettings.attachmentGrp = 0;
            this.setupAttachBars(this.clauseCodeAttachmentSettings);
        }
    }

    loadComment(keyData: CommCodeClauseCodeRelationDTO): void {
        let memoRequestDto = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         keyData.clauseMtsn,
            "businessUnit": keyData.origBusinessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.riMaintenanceClauseCodeService.getMemo(memoRequestDto)
                .subscribe(data => {
                    this.clauseCodeCommentsModel = data.memoHtml;
                });
        } else {
            this.clauseCodeCommentsModel = "";
        }
        this.clauseCodeAttachmentSettings.attachmentGrp = keyData.attachmentGrp;
        this.clauseCodeAttachmentSettings.businessUnit = keyData.origBusinessUnit;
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
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    this.domain.currentClauseCodeIndex = 0;
                    if ( data.relationList ) {
                        this.domain.riMaintenanceClauseCodeListData = data.relationList;
                        this.createMapSource();
                        this.setClauseCode(this.domain.riMaintenanceClauseCodeListData[0]);
                    } else {
                        this.domain.riMaintenanceClauseCodeListData = [];
                        this.createMapSource();
                        this.setClauseCode(null);
                    }
                    this.originalClauseCodeData = lodash.cloneDeep( this.domain.riMaintenanceClauseCodeListData );
                    this.domain.currentClauseCodeGridResults = this.originalClauseCodeData;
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
        return firstValueFrom(this.riMaintenanceClauseCodeService.listCommodityCodeClauseCodeRelations(params)).then(result => result);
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
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.clauseCodeHtmlEditor, editorConfig);
    }
}

