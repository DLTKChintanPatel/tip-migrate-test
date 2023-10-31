import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { AuditTrailService } from "./auditTrail.service";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { Get5WhyPopupRequestDTO } from "src/sm_client/app/common/dataservice/dto/get5WhyPopupRequestDTO.model";

@Component({
    selector: 'audit-trail',
    templateUrl: './auditTrail.html'
  })
  export class AuditTrailComponent  implements OnInit, OnDestroy, AfterViewInit {

    userData: any;
    auditTrailGridContainers: any;
    auditTrailGridConfigs: TipGridConfig<any>;
    auditTrailGridContainer: string;
    auditTrailGenericName: string;
    auditTrailGridData: any[];
    popup5WhyData: any;
    screenIsViewOnly: boolean;
    vari: any;
    @ViewChild(GridComponent) auditGrid: GridComponent;
    @ViewChild('5WhyHTMLEditor1') fiveWhyHTMLEditor1: DxHtmlEditorComponent;
    @ViewChild('5WhyHTMLEditor2') fiveWhyHTMLEditor2: DxHtmlEditorComponent;
    @ViewChild('5WhyHTMLEditor3') fiveWhyHTMLEditor3: DxHtmlEditorComponent;
    @ViewChild('5WhyHTMLEditor4') fiveWhyHTMLEditor4: DxHtmlEditorComponent;
    @ViewChild('5WhyHTMLEditor5') fiveWhyHTMLEditor5: DxHtmlEditorComponent;
    @ViewChild('5WhyRootCauseHTMLEditor') fiveWhyRootCauseHTMLEditor: DxHtmlEditorComponent; 
    
    constructor(public  angularDataService: AngularDataService, public auditTrailService: AuditTrailService) {
       
    }
    ngOnInit(): void {
        this.auditTrailGridData = [];
        this.auditTrailGridContainer = "AUDIT_TRAIL_GRID_CONTAINER";
        this.auditTrailGenericName = "AUDIT_TRAIL_GRID_GENERIC_NAME";
        this.vari = this.angularDataService.returnLanguage();
        this.popup5WhyData = {};
        this.screenIsViewOnly = false;
    }

    ngOnDestroy(): void {
        //super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.auditTrailGridConfigs= this.getGridConfig();
    }

    getGridConfig() {
    let gridConfig =  GridComponent.getGridDefaultConfig(this.auditTrailGridContainer);
    gridConfig.columns = this.auditTrailService.getAuditTrailGridColumns(this.vari[0]);
    gridConfig.columnAutoWidth = true;
    gridConfig.wordWrapEnabled = true;
    // this.gridConfigs.stateStoring = this.auditTrailGridHelper.initGridStateStoring();
    // this.gridConfigs.toolbar = this.auditTrailGridHelpers.getToolBarConfig(gridConfig.columns);

    let superOnContentReady = gridConfig.onContentReady;
    gridConfig.onContentReady = (e) => {
       
        superOnContentReady(e);
        let keys = e.component.getSelectedRowKeys();
        if ( keys.length == 0) {
           e.component.selectRowsByIndexes([0]);
        }
    };

    return gridConfig;

  }

  showAuditTrail(moduleParams?: Get5WhyPopupRequestDTO) {
   this.get5WhyPopupData(moduleParams);
    setTimeout(() => {
        showModal('#popup5WhyForm123');
    }, 0);
  }

  get5WhyPopupData(moduleParams) {
     this.auditTrailService.get5WhyPopupData(moduleParams).subscribe(data => {
        if(data.message) {

        } else {
            this.auditTrailGridData = data.get5WhyPopupData;
        }
     });
  }
   
    
  }