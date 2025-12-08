'use strict';
import BaseComponentController from '../../../baseComponent.controller';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RiAuditTrailService } from './RiAuditTrail.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { ReceivingInspectionDomain } from '../../receivingInspection.domain';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RiRecordAudit } from 'src/sm_client/app/common/dataservice/domain/riRecordAudit.model';
import { RiTransactHist } from 'src/sm_client/app/common/dataservice/domain/riTransactHist.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { ExtendedRiSetup } from '../../../riAdministration/riParameters/riParameters.domain';
import { Column } from 'devextreme/ui/data_grid';
import { isNullOrUndefined } from '../../../../utils/objectUtils';

@Component({
    selector: 'ri-audit-trail-modal',
    templateUrl: './RiAuditTrail.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,        GridComponent,
        FormsModule
    ]
})
export class RiAuditTrail  extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{
    modalParams: RiAuditTrailModalParams;
    riIdentAuditGridContainer: string;
    riIdentAuditGenericName: string;
    riIdentAuditGridData: RiRecordAudit[];
    riIdentAuditGridConfig: TipGridConfig<RiRecordAudit>;
    riTransactAuditGridContainer: string;
    riTransactAuditGenericName: string;
    riTransactAuditGridConfig: TipGridConfig<RiTransactHist>;
    riTransactAuditGridData: RiTransactHist[];
    riIdentAuditGridHelper: GridHelper;
    riTransactAuditGridHelper: GridHelper;
    editReversalCommentMemoText: string;
    @ViewChild("riTransactAuditGrid") riTransactAuditGrid: GridComponent;
    @ViewChild("riIdentAuditGrid") riIdentAuditGrid: GridComponent;
    @ViewChild('riAuditTrailModal', { static: false }) riAuditTrailModal: ElementRef;
    @ViewChild("editReversalCommentMemoContainer") editReversalCommentMemoComponent: DxHtmlEditorComponent;
    constructor(public riAuditTrailService: RiAuditTrailService, public receivingInspectionDomain: ReceivingInspectionDomain, public tipSharedService: TipSharedService, public navigationService: NavigationService, router: Router ) {
        super("RiAuditTrail", tipSharedService.angularDataService, navigationService, receivingInspectionDomain, tipSharedService, router);
       
    }
    ngOnInit(): void {
        super.onInit();
        this.modalParams = null;
        this.riIdentAuditGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_IDENT_AUDIT_GRID_CONTAINER;
        this.riIdentAuditGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_IDENT_AUDIT_GENERIC_NAME;
        this.riIdentAuditGridData = [];
      
        this.riTransactAuditGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_TRANSACT_AUDIT_GRID_CONTAINER;
        this.riTransactAuditGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_TRANSACT_AUDIT_GENERIC_NAME;
        this.riTransactAuditGridData = [];
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.riIdentAuditGridHelper = new GridHelper(this.angularDataService, this.riIdentAuditGridContainer, this.riIdentAuditGenericName, this.riIdentAuditGrid.getGridInstance());
        this.riTransactAuditGridHelper = new GridHelper(this.angularDataService, this.riTransactAuditGridContainer, this.riTransactAuditGenericName, this.riTransactAuditGrid.getGridInstance());
        this.riTransactAuditGridConfig = this.getRiTransactAuditGridConfig(this);
        this.riIdentAuditGridConfig = this.getRiIdentAuditGridConfig(this);
        this.setEditReversalCommentEditorConfig();
    }

    viewAuditTrail() {
        if (this.modalParams.isTraceControlled) {
            let dataGrid = this.riTransactAuditGrid.getGridInstance();
            let state = dataGrid.state();
            let gridColumns = this.riAuditTrailService.getRiTransactAuditTrailListGridColumns(this.vari[0], this.modalParams.riSetup);

            dataGrid.option("columns", gridColumns as Column[]);
            dataGrid.state(state);
        }

        let params = {
            "risn":         this.modalParams.risn,
            "businessUnit": this.modalParams.businessUnit
        };
        this.riAuditTrailService.getRiRecordAuditList(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.riIdentAuditGridData = data.auditList;
               ($(this.riAuditTrailModal.nativeElement) as any).modal('show');
                let riAuditGridInstance = this.riIdentAuditGrid.getGridInstance();
                setTimeout( () => {
                    riAuditGridInstance.refresh();
                    riAuditGridInstance.repaint();
                }, 100);
                for (let item of this.riIdentAuditGridData) {
                    item.dateModified = item.dateModified ? dateToFrmtDateDetailedWithoutAmPm(item.dateModified) : null;
                }
                let params1 = {
                    "receiverNum":  this.modalParams.receiverNum,
                    "businessUnit": this.modalParams.businessUnit
                };
                this.riAuditTrailService.getRiTransactHistList(params1).subscribe(data1 => {
                    if (data1.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.riTransactAuditGridData = data1.histList;
                    }
                });
            }
        });
    }

    getRiIdentAuditGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.riIdentAuditGridContainer);
        gridConfig.columns = self.riAuditTrailService.getRiIdentAuditTrailListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 250;
        gridConfig.width = "100%";
       
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.riIdentAuditGrid.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows([this.riIdentAuditGridData[0]], false);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if((e?.currentSelectedRowKeys?.length > 0) && !isNullOrUndefined(e.currentSelectedRowKeys[0].editReversalMtsn)) {
                this.loadEditReversalCommentMemo(e.currentSelectedRowKeys[0].editReversalMtsn);
            } else {
                this.editReversalCommentMemoText = "";
            }
        };
         
		 gridConfig.stateStoring = this.riIdentAuditGridHelper.initGridStateStoring();
         gridConfig.toolbar = this.riIdentAuditGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    getRiTransactAuditGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.riTransactAuditGridContainer);
        gridConfig.columns = self.riAuditTrailService.getRiTransactAuditTrailListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 250;
        gridConfig.width = "100%";
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid =this.riTransactAuditGrid.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows([this.riTransactAuditGridData[0]], false);
            }
        };
        gridConfig.stateStoring = this.riTransactAuditGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riTransactAuditGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    openRiAuditTrailModal(params) {
        this.modalParams = params;
        this.viewAuditTrail();
    }

    setEditReversalCommentEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.editReversalCommentMemoComponent, editorConfig);
    }

    loadEditReversalCommentMemo(editReversalMtsn: number) {
        let params = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         editReversalMtsn,
            "businessUnit": this.receivingInspectionDomain.riIdentRec.riRecord.businessUnit
        };

        this.riAuditTrailService.getMemoText( params )
        .subscribe( data => {
            this.editReversalCommentMemoText = data.text;
        } );
    }
}

export type RiAuditTrailModalParams = {
    risn: number,
    businessUnit: string,
    receiverNum: string,
    isTraceControlled?: boolean,
    riSetup?: ExtendedRiSetup
}
