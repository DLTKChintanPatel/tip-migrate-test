import { AfterViewChecked, AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, QueryList, ViewChild, ViewChildren } from '@angular/core';
import $log from 'hlog';
import { Subscription } from 'rxjs';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AuditTrailMemoAttachDTO } from 'src/sm_client/app/common/dataservice/dto/auditTrailMemoAttachDTO.model';
import { AuditTrailRecordDTO } from 'src/sm_client/app/common/dataservice/dto/auditTrailRecordDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { viewMoreViewLessFeature } from 'src/sm_client/app/utils/tipUtils';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import lodash from 'lodash';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipQaUiElement } from '../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { AuditTrailColumnDTO } from 'src/sm_client/app/common/dataservice/dto/auditTrailColumnDTO.model';
interface AuditMemoAttach extends AuditTrailMemoAttachDTO{
  attachmentSettings?: TipAttachmentSettings;
  memoText?: string;
  
}
@Component({
  selector: 'tip-audit-trail',
  templateUrl: './tip-audit-trail.component.html',
  styleUrls: ['./tip-audit-trail.component.scss']
})
export class TipAuditTrailComponent implements OnInit, OnDestroy, AfterViewInit, AfterViewChecked {
  @Input() vari: any[];
  @Output() loadAuditDataSegment = new EventEmitter<any>()
  @ViewChild('auditTrailGrid') auditTrailGridModal: ElementRef;
  @ViewChildren('auditGrid') auditGridComponents: QueryList<GridComponent>;
  auditTrailWarningMessage: string = null;
  allAuditTrails: AuditTrailRecordDTO[];
  auditTrailGridHeaders: string[];
  auditTrailGridHeaderStrings: any;
  auditTrailGridContainers: string[];
  auditTrailGridConfigs: TipGridConfig<any>[];
  auditTrailGridData: any[];
  auditTrailMemoAttach: AuditMemoAttach[][];
  auditTrailModule: string;
  attachmentModule: string;
  currentResultRemarkMemoText: string;
  auditCustomElementListByAuditIndex: Map<number, TipQaUiElement[]> = new Map();
  userData: any;
  moduleAuditTablesMapper: any = {
    "NC": [ "NonconformHist", "NclineHist", "NclineDHist", "NclineCHist", "NclineClsHist" ]
  };
  subscriptions: Subscription[] = [];
  auditTrailGridHelpers: GridHelper[];
  allAuditTrailsLoaded: boolean;
  editReversalCommentMemoText: string;
  expandedRows: Map<object, boolean>;
  @ViewChild("editReversalCommentMemoContainer") editReversalCommentMemoComponent: DxHtmlEditorComponent;

  constructor(private angularDataService: AngularDataService) {
    this.userData = this.angularDataService.getUser().getUserData();
  }

  ngOnInit(): void {

  }

  ngAfterViewInit() {
    console.log("audit view init: ngAfterViewInit")
    if (this.auditGridComponents) {
      this.auditGridComponents.forEach(grid => grid.getGridInstance().updateDimensions())
    }
    const subscription = this.auditGridComponents.changes.subscribe(() => {
      if (this.auditGridComponents) {
        this.auditGridComponents.forEach(grid => grid.getGridInstance().updateDimensions())
      }
    })
    this.subscriptions.push(subscription);
    //Grids doesn't show up properly in audit trail modal. To display it properly, we need to refresh the grid on panel collapse
    $(this.auditTrailGridModal.nativeElement).on('shown.bs.collapse', '.panel', (e) => {
      this.refreshGrids();
    });
  }

  ngAfterViewChecked(): void {
    if(lodash.size(this.auditGridComponents) > 0 && this.allAuditTrailsLoaded) {
      this.allAuditTrailsLoaded = false;
      for (let i = 0; i < this.allAuditTrails.length; i++) {
        this.auditTrailGridHelpers[i] = new GridHelper(this.angularDataService, this.auditTrailGridContainers[i], this.auditTrailGridContainers[i], this.auditGridComponents.get(i).getGridInstance());
        this.auditTrailGridConfigs[i] = this.getAuditTrailGridConfig(i,  this.allAuditTrails[i].tableName);
      }
      this.setEditReversalCommentEditorConfig();
    }
  }

  ngOnDestroy() {
    this.subscriptions.forEach(r => r.unsubscribe());
  }

  showAuditTrail(moduleName: string, moduleParam: string | number, businessUnit: string) {
    $log.info('showAuditTrail clicked');
    if (!moduleName || !moduleParam) {
      $log.error('Select record to view audit trail.');
      return;
    }
    if (typeof moduleParam === 'number') {
      moduleParam.toString();
    }
    this.allAuditTrails = [];
    this.expandedRows = new Map();
    this.getAllAuditTrails(moduleName, moduleParam, businessUnit).then(data => {
      this.allAuditTrailsLoaded = true;
      switch(moduleName) {
        case "GT_CAL_RESULT":
          this.auditTrailModule = "GT";
          break;
        case "WO_OP":
          this.auditTrailModule = "G";
          break;
        default:
          this.auditTrailModule = moduleName;
      }
      switch(this.auditTrailModule) {
        case "CA_SUPREC":
          this.attachmentModule = "CA";
          break;
        case "ITEM_MASTER":
          this.attachmentModule = "G";
          break;
        default:
          this.attachmentModule = this.auditTrailModule;
      }
      this.initAuditTrailGridHeader();
      this.initAuditTrailGridContainers();
      this.initAuditTrailGridHelpersWithNullValues();
      this.initAuditTrailGridConfigsWithNullValues();
      this.initAuditTrailGridData();
      this.initAuditTrailMemoAttach();
      this.currentResultRemarkMemoText = "";
      this.editReversalCommentMemoText = "";
      this.auditCustomElementListByAuditIndex.clear();
    });
  }
  closeAuditTrail() {
    if (this.auditGridComponents) {
      this.auditGridComponents.forEach(grid => grid.getGridInstance().hideColumnChooser())
    }
  }

  private getAllAuditTrails(moduleName: string, moduleParam: any, businessUnit: string) {
    if (!businessUnit) {
      businessUnit = this.userData.businessUnit;
    }
    let params = {
      "businessUnit": businessUnit,
      "moduleName": moduleName,
      "moduleParam": moduleParam
    };
    return firstValueFrom(this.angularDataService.getAuditTrail(params).pipe(
      map(response => response.body))).then(data => {
      $log.info("showAllAuditTrails data: ", data);
      let response = data;
      let message = response.message;
      if (message) {
        if (this.vari[0][message]) {
          this.auditTrailWarningMessage = this.vari[0][message];
        } else {
          this.auditTrailWarningMessage = message;
        }
      } else {
        this.auditTrailWarningMessage = "";
      }
      showModal(this.auditTrailGridModal.nativeElement)
      this.allAuditTrails = response.auditTrailRecords;

      if (this.allAuditTrails && moduleName === 'CA') {
        for (let tableIndex = 0; tableIndex < this.allAuditTrails.length; ++tableIndex) {
          if (this.allAuditTrails[tableIndex].tableName === 'CorrectHist') {
            for (let columnIndex = 0; columnIndex < this.allAuditTrails[tableIndex].columnNames.length; ++columnIndex) {
              if (this.allAuditTrails[tableIndex].columnNames[columnIndex].dataField === 'canumber') {
                this.allAuditTrails[tableIndex].columnNames[columnIndex].dataField = 'caNumber';
                break;
              }
            }
            this.allAuditTrails[tableIndex].rowData.forEach((row, rowIndex) => {
              this.allAuditTrails[tableIndex].rowData[rowIndex].caNumber = row.canumber;
            });
            break;
          }
        }
      }
    });
  }
  private initAuditTrailGridHeader() {
    this.auditTrailGridHeaders = [];
    this.auditTrailGridHeaderStrings = {};
    for (let i = 0; i < this.allAuditTrails.length; i++) {
      this.auditTrailGridHeaders[i] = this.allAuditTrails[i].tableName.toUpperCase();
    }
  }

  private initAuditTrailGridContainers() {
    this.auditTrailGridContainers = [];
    for (let i = 0; i < this.allAuditTrails.length; i++) {
      this.auditTrailGridContainers[i] = 'auditContainer' + this.allAuditTrails[i].tableName; // rjw : need tablename for loaAuditGridMemos'auditTrailContainer'+ i;
    }
  }

  private initAuditTrailGridConfigsWithNullValues() {
    this.auditTrailGridConfigs = [];
    for (let i = 0; i < this.allAuditTrails.length; i++) {
      this.auditTrailGridConfigs[i] = null;
    }
  }

  private initAuditTrailGridData() {
    this.auditTrailGridData = [];
    for (let i = 0; i < this.allAuditTrails.length; i++) {
      this.auditTrailGridData[i] = this.getAuditTrailGridData(i);
    }
  }

  private initAuditTrailGridHelpersWithNullValues() {
    this.auditTrailGridHelpers = [];
    for (let i = 0; i < this.allAuditTrails.length; i++) {
      this.auditTrailGridHelpers[i] = null;
    }
  }

  private initAuditTrailMemoAttach() {
    this.auditTrailMemoAttach = [];

    for (let i = 0; i < this.allAuditTrails.length; i++) {
      this.auditTrailMemoAttach[i] = this.allAuditTrails[i].memoAttachments;
      for (let x = 0; x < this.auditTrailMemoAttach[i].length; x++) {
        this.auditTrailMemoAttach[i][x].memoText = "";
        this.auditTrailMemoAttach[i][x].attachmentSettings = {
          "isViewOnly": true,
          "moduleType": this.attachmentModule,
          "canInsertAttachment": false,
          "maxAttachmentSize": 0,
          "allowProprietary": false,
          "canShowProprietary": false,
          "businessUnit": "",
          "attachmentGrp": 0,
          "viewingDoc": false
        };
      }
    }
  }
  private refreshGrids() {
    if (this.allAuditTrails && this.auditGridComponents) {
      this.auditGridComponents.forEach(grid => grid.getGridInstance().refresh())
      setTimeout(() => {
        this.auditGridComponents.forEach(grid => grid.getGridInstance().updateDimensions())
      }, 100);
    }
  }

  private getAuditTrailGridConfig(index, tableName) {
    const gridContainer = this.auditTrailGridContainers[index];
    let gridConfig = GridComponent.getGridDefaultConfig(gridContainer);
    gridConfig.columns = this.getAuditTrailGridColumns(index);
    gridConfig.columnAutoWidth = true;
    gridConfig.wordWrapEnabled = true;
    gridConfig.stateStoring = this.auditTrailGridHelpers[index].initGridStateStoring();
    gridConfig.toolbar = this.auditTrailGridHelpers[index].getToolBarConfig(gridConfig.columns);
    gridConfig.onSelectionChanged = (e) => {
      $log.info('onSelectionChanged', e);
      this.loadAuditGridMemoAttach(e, tableName);
      this.loadAuditResultRemark(e.selectedRowsData[0]);
      this.loadAuditDataSegments(e, tableName);
      if(e?.selectedRowsData?.length > 0 && e.selectedRowsData[0].editReversalMtsn) {
        this.loadEditReversalCommentMemo(e.selectedRowsData[0].editReversalMtsn, e.selectedRowsData[0].businessUnit)
      } else {
        this.editReversalCommentMemoText = '';
      }
    };

    return gridConfig;
  }

  private loadAuditGridMemoAttach(e, tableName) {
    $log.info('loadAuditGridMemoAttach ', e);
    let businessUnit = this.userData.businessUnit;
    let data = e.selectedRowsData[0];

    for (let i = 0; i < this.allAuditTrails.length; i++) {
      if (this.allAuditTrails[i].tableName == tableName) {
        for (let x = 0; x < this.auditTrailMemoAttach[i].length; x++) {
          this.loadMemoText(data, this.auditTrailMemoAttach[i][x], businessUnit);
          this.setupAttachment(data, this.auditTrailMemoAttach[i][x], businessUnit);
        }
      }
    }
  }

  private loadAuditDataSegments(e, table) {

    if (isNullOrUndefined(this.moduleAuditTablesMapper[this.auditTrailModule]) || !this.moduleAuditTablesMapper[this.auditTrailModule].includes(table)) {
      return;
    }

    let selectedAuditRecord = e.selectedRowsData[0];

    for (let i = 0; i < this.allAuditTrails.length; i++) {
      if (this.allAuditTrails[i].tableName == table) {
        let param = {
          "auditTrailIndex": i,
          "tableName": table,
          "selectedAuditRecord": selectedAuditRecord,
        };
        this.loadAuditDataSegment.emit(param);
        break;
      }
    }
  }

  private setupAttachment(data, attachment, businessUnit) {
    let value = (data.hasOwnProperty(attachment.attachmentGrp)) ? data[attachment.attachmentGrp] : 0;
    attachment.attachmentSettings.attachmentGrp = value;
    attachment.attachmentSettings.businessUnit = businessUnit;
  }

  private loadMemoText(data, attachment, businessUnit) {
    let value = (data?.hasOwnProperty(attachment.memoMtsn)) ? data[attachment.memoMtsn] : 0;
    if (value == 0) {
      attachment.memoText = "";
    } else {
      let params = {
        "businessUnit": businessUnit,
        "moduleType": this.attachmentModule,
        // "rStatus":      'A',         //Do not use R_STATUS for audit trails otherwise instruction will not be pulled
        "mtsn": value
      };
      this.angularDataService.getMemoText(params).subscribe(res => {
        if (res.body.message) {
          // this.warningMessage = data.data.message; //may need to change later
          // angular.element( '#warningMessNcIdent' ).modal( 'show' );
        } else {
          if (res.body) {
            attachment.memoText = res.body.text;
          }
        }
      });
    }
  }

  private loadAuditResultRemark(data) {
    if (data.resultMtsn != null && data.resultMtsn > 0) {
      let params: MemoRequestDTO = {
        "businessUnit": data.businessUnit,
        "moduleType": this.auditTrailModule,
        "mtsn": data.resultMtsn
      };
      this.angularDataService.getMemoText(params).subscribe(res => {
        if (res.body) {
          this.currentResultRemarkMemoText = res.body.text;
        }
      });
    }
  }

  private getAuditTrailGridColumns(index) {
    let dataFromDb = this.allAuditTrails[index];
    return this.getAuditTrailCaptions(dataFromDb.columnNames);
  }
  
  private getAuditTrailCaptions(columnNames: AuditTrailColumnDTO[]): AuditTrailColumnDTO[] {
    columnNames = columnNames.map(nameObj => {
        let column: TipGridColumn = { "dataField": nameObj.dataField, "alignment": 'center' }; // default

        if (nameObj.dataField.toLowerCase() === 'rstatus') {
            column.caption = "R Status";
        } else if (nameObj.dataField === 'reasonDateExtended') {
            column.alignment = 'left';
            column.cellTemplate = (container, options) => {
                viewMoreViewLessFeature(container, options, "reasonDateExtended", 20);
            };
        } else if (nameObj.dataField.toLowerCase().includes('date')) {
            column.dataType = 'datetime';
            column.format = "MM/dd/yyyy hh:mm:ss a";
        } else if (nameObj.dataField === 'remainingRoomMinutes') {
            column.caption = "Remaining Mechanical Life Minutes";
        } else if (nameObj.dataField === 'roomLifeMinutes') {
            column.caption = "Mechanical Life Minutes";
        } else if (nameObj.dataField === 'currentRemainingRoomMinutes') {
            column.caption = "Current Remaining Mechanical Life Minutes";
        } else if (nameObj.dataField === 'newRemainingRoomMinutes') {
            column.caption = "New Remaining Mechanical Life Minutes";
        } else if (nameObj.dataField === 'roomLifeWarningMinutes') {
            column.caption = "Mechanical Life Warning Minutes";
        }

        return column;
    });
    
    const filteredColumns = columnNames.filter(column => column.dataField !== "isExpanded");
    return filteredColumns;
}


  private getAuditTrailGridData(index) {
    let dataFromDb = this.allAuditTrails[index];
    return dataFromDb.rowData;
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

  loadEditReversalCommentMemo(editReversalMtsn: number, businessUnit: string) {
    businessUnit = businessUnit || this.userData.businessUnit;
    let params = {
        "moduleType":   "IP",
        "rStatus":      "A",
        "mtsn":         editReversalMtsn,
        "businessUnit": businessUnit
    };

    this.angularDataService.getMemoText( params )
      .pipe(map(response => response.body)).subscribe( data => {
        this.editReversalCommentMemoText = data.text;
      } );
  }

  showAuditDataSegment (auditCustomElementListByAuditIndex: Map<number, TipQaUiElement[]>) {
    this.auditCustomElementListByAuditIndex = auditCustomElementListByAuditIndex;
  }
  
  getCustomElementList(index: number) {
    return this.auditCustomElementListByAuditIndex.get(index);
  }
}
