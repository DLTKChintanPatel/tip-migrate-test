import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { WhyPopUpAuditService } from "./5whyAuditTrail.service";
import { DxHtmlEditorComponent, DxHtmlEditorModule } from "devextreme-angular";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { Get5WhyPopupRequestDTO } from "src/sm_client/app/common/dataservice/dto/get5WhyPopupRequestDTO.model";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import * as lodash from 'lodash';
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";

@Component({
    selector: 'tip-5why-audit-trail',
    templateUrl: './5whyAuditTrail.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        DxHtmlEditorModule
    ],  })
export class WhyPopUpAuditComponent  implements OnInit, OnDestroy, AfterViewInit {

        userData: any;
        auditTrailGridContainers: any;
        auditTrailGridConfigs: TipGridConfig<any>;
        auditTrailGridContainer: string;
        auditTrailGenericName: string;
        auditTrailGridData: any[];
        popup5WhyData: any;
        screenIsViewOnly: boolean;
        currentSelectedRecord: any = {};
        vari: any;
        @ViewChild(GridComponent) auditGrid: GridComponent;
        @ViewChild('5WhyHTMLEditor1') fiveWhyHTMLEditor1: DxHtmlEditorComponent;
        @ViewChild('5WhyHTMLEditor2') fiveWhyHTMLEditor2: DxHtmlEditorComponent;
        @ViewChild('5WhyHTMLEditor3') fiveWhyHTMLEditor3: DxHtmlEditorComponent;
        @ViewChild('5WhyHTMLEditor4') fiveWhyHTMLEditor4: DxHtmlEditorComponent;
        @ViewChild('5WhyHTMLEditor5') fiveWhyHTMLEditor5: DxHtmlEditorComponent;
        @ViewChild('5WhyRootCauseHTMLEditor') fiveWhyRootCauseHTMLEditor: DxHtmlEditorComponent;
        gridHelper: GridHelper;

        constructor(public  angularDataService: AngularDataService, public whyPopUpAuditService: WhyPopUpAuditService, public tipSharedService: TipSharedService) {

        }
        ngOnInit(): void {
            this.auditTrailGridData = [];
            this.auditTrailGridContainer = "AUDIT_TRAIL_GRID_CONTAINER";
            this.auditTrailGenericName = "AUDIT_TRAIL_GRID_GENERIC_NAME";
            this.vari = this.angularDataService.returnLanguage();
            this.popup5WhyData = {};
            this.screenIsViewOnly = true;
        }

        ngOnDestroy(): void {

        }

        ngAfterViewInit(): void {
            this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.auditTrailGridContainer,
            this.auditTrailGenericName, this.auditGrid.getGridInstance());
            this.auditTrailGridConfigs= this.getGridConfig();
        }
        getGridConfig() {
        let gridConfig =  GridComponent.getGridDefaultConfig(this.auditTrailGridContainer);
        gridConfig.columns = this.whyPopUpAuditService.getAuditTrailGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.onContentReady = (e) => {
            let keys = e.component.getSelectedRowKeys();
            if ( keys != null && keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            if ( lodash.isObject( e ) && lodash.isObject( e.selectedRowsData[0] ) ) {
                this.currentSelectedRecord = e.selectedRowsData[0];
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();

        return gridConfig;

    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.vari[0][msg] ? this.vari[0][msg] : msg, MESSAGE_DIALOG_BOX.OK);
    }

    showAuditTrail(moduleParams?: any) {
        if(!moduleParams.isPreview) {
            this.get5WhyPopupData(moduleParams);
        }

      ///  setTimeout(() => {
            showModal('#auditTrail');
       // }, 0);
    }

    get5WhyPopupData(moduleParams) {
        let params: Get5WhyPopupRequestDTO = {
            "modulesn":        moduleParams.modulesn,
            "businessUnit": moduleParams.businessUnit,
            "letter": moduleParams.letter,
            "moduleName": moduleParams.moduleName,
            "fromAuditTrail": true
        };

        this.whyPopUpAuditService.get5WhyPopupDataforAudit(params).subscribe(data => {
            if(data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.auditTrailGridData = data.whyPopUPList;
            }
        });
    }

}
