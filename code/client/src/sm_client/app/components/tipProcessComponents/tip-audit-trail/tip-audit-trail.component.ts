import { AfterViewChecked, AfterViewInit, ChangeDetectorRef, Component, ElementRef,Input, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren , input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import $log from 'hlog';
import { AuditTrailMemoAttachDTO } from 'src/sm_client/app/common/dataservice/dto/auditTrailMemoAttachDTO.model';
import { AuditTrailRecordDTO } from 'src/sm_client/app/common/dataservice/dto/auditTrailRecordDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { getVariMessage, viewMoreViewLessFeature } from 'src/sm_client/app/utils/tipUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import * as lodash from 'lodash';
import { DxHtmlEditorComponent, DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { AuditTrailColumnDTO } from 'src/sm_client/app/common/dataservice/dto/auditTrailColumnDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Enums } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCustomDataGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/genericCustomDataGetRequestDTO.model';
import { RiAuditTrailService } from '../../receivingInspection/receivingInspectionModals/RiAuditTrail/RiAuditTrail.service';
import { RICriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaRequestDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
interface AuditMemoAttach extends AuditTrailMemoAttachDTO{
  attachmentSettings?: TipAttachmentSettings;
  memoText?: string;

}
@Component({
  selector: 'tip-audit-trail',
  templateUrl: './tip-audit-trail.component.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        GridComponent,
        TipAttachmentBarComponent,
        TipQaUiComponent
    ],  styleUrls: ['./tip-audit-trail.component.scss'],

})
export class TipAuditTrailComponent implements OnInit, OnDestroy, AfterViewInit, AfterViewChecked {
  lang = input<any>();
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
  originalModuleName: string;  // TFS-2506375: Track original module name to differentiate audit trails
  memoAttachModule: string;
  currentResultRemarkMemoText: string;
  customDataParams: AuditTrailCustomDataParams;
  auditCustomElementListByAuditIndex: Map<number, TipQaUiElement[]> = new Map();
  auditCustomElementDataListByAuditIndex: Map<number, any[]> = new Map();
  auditCustomElementListByScreenName: Map<string, TipQaUiElement[]> = new Map();
  auditCustomElementDataObj: any;
  enums: Enums;
  userData: any;
  moduleAuditTablesMapper: any = {
    "NC": [ "NonconformHist", "NclineHist", "NclineDHist", "NclineCHist", "NclineClsHist" ],
    "IM": [ "PART_NUMBER" ]
  };
  tableToScreenName: any = {
    "NonconformHist": "ncIdentification",
    "NclineHist": 	  "ncDiscrepancy",
    "NclineDHist": 	  "ncDisposition",
    "NclineCHist": 	  "ncCauseCorrectiveAction",
    "NclineClsHist":  "ncClosure",
    "PART_NUMBER":    "itemMasterPartNumber"
  }
  subscriptions: Subscription[] = [];
  auditTrailGridHelpers: GridHelper[];
  allAuditTrailsLoaded: boolean;
  editReversalCommentMemoText: string;
  expandedRows: Map<object, boolean>;
  @ViewChild("editReversalCommentMemoContainer") editReversalCommentMemoComponent: DxHtmlEditorComponent;

  // Criteria navigation properties
  criteriaCodesList: any[] = [];
  currentCriteriaIndex: number = -1;
  currentCriteriaCode: string = '';
  currentCriteriaDesc: string = '';
  moduleParam: any; // Store the original module parameter

  // Cache for all criteria audit trail data (for local filtering)
  allCriteriaAuditData: any[] = [];
  originalCriteriaAuditData: any[] = [];

  constructor(private readonly tipSharedService: TipSharedService, private readonly riAuditTrailService: RiAuditTrailService, private cdr: ChangeDetectorRef) {
    this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
  }

  ngOnInit(): void {
    this.enums = new Enums();
  }

  ngAfterViewInit() {
    if (this.auditGridComponents) {
      this.auditGridComponents.forEach(grid => grid.getGridInstance().updateDimensions())
    }
    const subscription = this.auditGridComponents.changes.subscribe(() => {
      if (this.auditGridComponents) {
        this.auditGridComponents.forEach(grid => grid.getGridInstance().updateDimensions())
      }
    })
    this.subscriptions.push(subscription);
    $(this.auditTrailGridModal.nativeElement).on('click', '.panel-heading [data-toggle="collapse"]', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const target = $(e.currentTarget).attr('href');
      ($(this.auditTrailGridModal.nativeElement).find(target) as any).collapse('toggle');
    });
    $(this.auditTrailGridModal.nativeElement).on('shown.bs.collapse', '.panel', (e) => {
      this.refreshGrids();
      if (this.auditTrailModule === 'IP' && this.editReversalCommentMemoComponent?.instance) {
        setTimeout(() => {
          this.editReversalCommentMemoComponent.instance.repaint();
        }, 100);
      }
    });
  }

  ngAfterViewChecked(): void {
    if(lodash.size(this.auditGridComponents) > 0 && this.allAuditTrailsLoaded) {
      this.allAuditTrailsLoaded = false;
      for (let i = 0; i < this.allAuditTrails.length; i++) {
        this.auditTrailGridHelpers[i] = new GridHelper(this.tipSharedService.angularDataService, this.auditTrailGridContainers[i],
          this.auditTrailGridContainers[i], this.auditGridComponents.get(i).getGridInstance());
        this.auditTrailGridConfigs[i] = this.getAuditTrailGridConfig(i,  this.allAuditTrails[i].tableName);
      }
      this.setEditReversalCommentEditorConfig();
    }
  }

  ngOnDestroy() {
    this.subscriptions.forEach(r => r.unsubscribe());
  }

  showAuditTrail(moduleName: string, moduleParam: string | number, businessUnit: string, customDataParams?: AuditTrailCustomDataParams) {
    $log.info('showAuditTrail clicked');
    if (!moduleName || !moduleParam) {
      $log.error('Select record to view audit trail.');
      return;
    }
    this.customDataParams = customDataParams;
    this.allAuditTrails = [];
    this.expandedRows = new Map();
    this.originalModuleName = moduleName;  // TFS-2506375: Store original module name before conversion
    this.moduleParam = moduleParam; // Store for criteria navigation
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
        this.memoAttachModule = "CA";
        break;
      case "IM":
        this.memoAttachModule = "G";
        break;
      default:
        this.memoAttachModule = this.auditTrailModule;
    }
    this.auditCustomElementListByScreenName.clear();
    this.auditCustomElementListByAuditIndex.clear();
    this.auditCustomElementDataListByAuditIndex.clear();
		this.auditCustomElementDataObj = {};
    if (this.customDataParams?.moduleFk && this.customDataParams?.moduleRev) {
        this.loadAuditCustomElements(businessUnit);
    }
    this.getAllAuditTrails(moduleName, moduleParam, businessUnit).then(data => {
      this.allAuditTrailsLoaded = true;
      this.initAuditTrailGridHeader();
      this.initAuditTrailGridContainers();
      this.initAuditTrailGridHelpersWithNullValues();
      this.initAuditTrailGridConfigsWithNullValues();
      this.initAuditTrailGridData();
      this.initAuditTrailMemoAttach();
      this.currentResultRemarkMemoText = "";
      this.editReversalCommentMemoText = "";
      this.auditCustomElementListByAuditIndex.clear();

      // Load criteria codes for RI audit trail
      if (this.auditTrailModule === 'RI') {
        const risn = typeof moduleParam === 'number' ? moduleParam : parseInt(moduleParam as string, 10);
        this.loadCriteriaCodesList(businessUnit, risn);
      }

      // Trigger change detection after all initialization is complete
      this.cdr.detectChanges();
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
    return firstValueFrom(this.tipSharedService.angularDataService.getAuditTrail(params).pipe(
      map(response => response.body))).then(data => {
      $log.info("showAllAuditTrails data: ", data);
      let response = data;
      let message = response.message;
      if (message) {
        if (this.lang()[message]) {
          this.auditTrailWarningMessage = this.lang()[message];
        } else {
          this.auditTrailWarningMessage = message;
        }
      } else {
        this.auditTrailWarningMessage = "";
      }

      // Open the modal with extremely high z-index to ensure visibility
      const modalElement = this.auditTrailGridModal.nativeElement;

      // Move modal to body to escape any stacking context issues
      if (modalElement.parentElement !== document.body) {
        document.body.appendChild(modalElement);
      }

      // Bootstrap 3's enforceFocus traps keyboard focus inside the modal, which prevents
      // DevExtreme overlays (e.g. column chooser search bar) rendered outside the modal DOM
      // from receiving keyboard input. Override to allow focus on DevExtreme overlay elements.
      ($ as any).fn.modal.Constructor.prototype.enforceFocus = function () {
        $(document).off('focusin.bs.modal').on('focusin.bs.modal', $.proxy(function (e: any) {
          if (
            document !== e.target &&
            this.$element[0] !== e.target &&
            !this.$element.has(e.target).length &&
            !$(e.target).closest('.dx-overlay-wrapper').length
          ) {
            this.$element.trigger('focus');
          }
        }, this));
      };
      showModal(modalElement);

      this.allAuditTrails = response.auditTrailRecords;
      if (this.allAuditTrails && moduleName === 'RI') {
        const criteriaAuditIndex = this.getCriteriaAuditTrailIndex();
        if (criteriaAuditIndex >= 0 && this.allAuditTrails[criteriaAuditIndex]) {
          this.allCriteriaAuditData = [...(this.allAuditTrails[criteriaAuditIndex].rowData || [])];
          this.originalCriteriaAuditData = [...this.allCriteriaAuditData];
        }
      }

      if (this.allAuditTrails && moduleName === 'CA') {
        for (let auditTrail of this.allAuditTrails) {
          if (auditTrail.tableName === 'CorrectHist') {
            for (let column of auditTrail.columnNames) {
              if (column.dataField === 'canumber') {
                column.dataField = 'caNumber';
                break;
              }
            }
            auditTrail.rowData.forEach((row, rowIndex) => {
              auditTrail.rowData[rowIndex].caNumber = row.canumber;
            });
            break;
          }
        }
      }

      if (this.allAuditTrails && moduleName === 'TCM') {
        for (let auditTrail of this.allAuditTrails) {
          if (auditTrail.tableName === 'TcmInventoryRequalification') {
            auditTrail.columnNames = auditTrail.columnNames.filter(
              column => column.dataField !== 'newRemainingRoomMinutes'
            );
            break;
          }
        }
      }
      if (this.allAuditTrails && moduleName === 'RI' && this.allAuditTrails.length > 0) {
        this.allAuditTrails[0].tableName = 'RI Identification Audit Trail';
        // Rename the second audit trail section
        if (this.allAuditTrails.length > 1) {
          this.allAuditTrails[1].tableName = 'RI Result Audit Trail';
        }
        // Rename the third audit trail section
        if (this.allAuditTrails.length > 2) {
          this.allAuditTrails[2].tableName = 'RI Criteria Audit Trail';
        }
      }
    });
  }
  private initAuditTrailGridHeader() {
    this.auditTrailGridHeaders = [];
    this.auditTrailGridHeaderStrings = {};
    if (!this.allAuditTrails || this.allAuditTrails.length === 0) {
      console.warn('allAuditTrails is null or empty, skipping grid header initialization');
      return;
    }

    for (let i = 0; i < this.allAuditTrails.length; i++) {
      const tableName = this.allAuditTrails[i].tableName;
      this.auditTrailGridHeaders[i] = tableName ? tableName.toUpperCase() : '';

      if (tableName === 'RI Identification Audit Trail' ||
          tableName === 'RI Result Audit Trail' ||
          tableName === 'RI Criteria Audit Trail') {
        this.auditTrailGridHeaderStrings[i] = tableName;
      }
    }
  }

  private initAuditTrailGridContainers() {
    this.auditTrailGridContainers = [];
    for (let i = 0; i < this.allAuditTrails.length; i++) {
      this.auditTrailGridContainers[i] = 'auditContainer' + this.allAuditTrails[i].tableName.replace(/\s+/g, '').replace(/[^a-zA-Z0-9]/g, '');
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
      for (let memoAttach of this.auditTrailMemoAttach[i]) {
        memoAttach.memoText = "";
        memoAttach.attachmentSettings = this.getAttachmentSettings();
      }
    }
  }
  private refreshGrids() {
    if (this.allAuditTrails && this.auditGridComponents) {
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
        for (let memoAttach of this.auditTrailMemoAttach[i]) {
          this.loadMemoText(data, memoAttach, businessUnit);
          this.setupAttachment(data, memoAttach, businessUnit);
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
        this.loadDataSegmentAndAssignToElements(i, this.tableToScreenName[table], selectedAuditRecord);
        break;
      }
    }
  }

  private setupAttachment(data, attachment, businessUnit) {
    let value = (data.hasOwnProperty(attachment.attachmentGrp)) ? data[attachment.attachmentGrp] : 0;
    attachment.attachmentSettings = {
      ...attachment.attachmentSettings,
      attachmentGrp: value,
      businessUnit:  businessUnit
    };
  }

  private loadMemoText(data, attachment, businessUnit) {
    let value = (data?.hasOwnProperty(attachment.memoMtsn)) ? data[attachment.memoMtsn] : 0;
    if (value == 0) {
      attachment.memoText = "";
    } else {
      let params = {
        "businessUnit": businessUnit,
        "moduleType": this.memoAttachModule,
        "mtsn": value
      };
      this.tipSharedService.angularDataService.getMemoText(params).subscribe(res => {
        if (res.body.message) {
        } else if (res.body) {
          attachment.memoText = res.body.text;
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
      this.tipSharedService.angularDataService.getMemoText(params).subscribe(res => {
        if (res.body) {
          this.currentResultRemarkMemoText = res.body.text;
        }
      });
    }
  }

  private getAuditTrailGridColumns(index) {
    let dataFromDb = this.allAuditTrails[index];

    if (this.auditTrailModule === 'RI' && dataFromDb.tableName === 'Receiving Inspection Identification Audit Trail') {
      return this.riAuditTrailService.getRiIdentAuditTrailListGridColumns(this.lang());
    }

    if (this.auditTrailModule === 'RI' && dataFromDb.tableName === 'Receiving Inspection Result Audit Trail') {
      return this.riAuditTrailService.getRiTransactAuditTrailListGridColumns(this.lang());
    }

    if (this.auditTrailModule === 'RI' && dataFromDb.tableName === 'Receiving Inspection Criteria Audit Trail') {
      return this.riAuditTrailService.getRiCriteriaAuditTrailListGridColumns(this.lang());
    }

    return this.getAuditTrailCaptions(dataFromDb.columnNames, dataFromDb.rowData);
  }

  private getAuditTrailCaptions(columnNames: AuditTrailColumnDTO[], rowData?: any[]): AuditTrailColumnDTO[] {
    columnNames = columnNames.map(nameObj => {
        let column: TipGridColumn = { "dataField": nameObj.dataField, "alignment": 'center' }; // default

        if (nameObj.dataField.toLowerCase() === 'rstatus') {
            column.caption = "R Status";
        } else if (nameObj.dataField === 'reasonDateExtended') {
            column.alignment = 'left';
            column.cellTemplate = (container, options) => {
                viewMoreViewLessFeature(container, options, "reasonDateExtended", 20);
            };
        } else if (nameObj.dataField === 'mechanicalLifeUpdateValue' || nameObj.dataField === 'handlingLifeUpdateValue' || nameObj.dataField === 'containerQtyUpdateValue') {
            column.dataType = 'number';
        } else if (nameObj.dataField === 'mechanicalLifeUpdateType' || nameObj.dataField === 'handlingLifeUpdateType' || nameObj.dataField === 'containerQtyUpdateType') {
            column.dataType = 'string';
        } else if (nameObj.dataField.toLowerCase().includes('date')) {
            // Bug 2664217: auto-detect date vs datetime from server value to avoid phantom "12:00:00 AM" on date-only fields
            const sampleValue = this.findFirstNonNullValue(rowData, nameObj.dataField);
            if (sampleValue && sampleValue.includes(':')) {
                column.dataType = 'datetime';
                column.format = "MM/dd/yyyy hh:mm:ss a";
            } else {
                column.dataType = 'date';
                column.format = "MM/dd/yyyy";
            }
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
        } else if (this.auditTrailModule === 'G' && nameObj.dataField === 'auditTrailRevision') {
            // TFS-2506375: Different labels for Work Order vs Step Order audit trails
            if (this.originalModuleName === 'G') {
                column.caption = "Current Audit Trail Revision";  // Work Order Audit Trail
            } else if (this.originalModuleName === 'WO_OP') {
                column.caption = "Audit Trail Revision";  // Step Order / Sub Step Order Audit Trail
            }
        }

        return column;
    });
    // TFS-2506375: Exclude templateRouteRevUsed and woRoutingTemplateRev from Work Order Audit Trail only
    const filteredColumns = columnNames.filter(column => column.dataField !== "isExpanded" && !(this.auditTrailModule === "G" && column.dataField === "templateRouteRevUsed"  || column.dataField === "woRoutingTemplateRev"));
    return filteredColumns;
}

  private findFirstNonNullValue(rowData: any[], fieldName: string): string | null {
    if (!rowData || !rowData.length) return null;
    for (const row of rowData) {
        const val = row?.[fieldName];
        if (val != null && val !== '') {
            return typeof val === 'string' ? val : String(val);
        }
    }
    return null;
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

    this.tipSharedService.angularDataService.getMemoText( params )
      .pipe(map(response => response.body)).subscribe( data => {
        this.editReversalCommentMemoText = data.text;
      } );
  }

  getCustomElementList(index: number) {
    return this.auditCustomElementListByAuditIndex.get(index);
  }

  loadAuditCustomElements(businessUnit: string): void {
		let params: CustomElementGetRequestDTO = {
			"moduleFk":     this.customDataParams.moduleFk,
			"moduleRev":    this.customDataParams.moduleRev,
			"moduleSn":     this.customDataParams.moduleSn,
			"moduleName":   this.auditTrailModule,
			"businessUnit": businessUnit
		};
		this.tipSharedService.angularDataService.getAllCustomElements(params).pipe(map(response => response.body)).subscribe(data => {
			if (data.message) {
				this.tipSharedService.messageDialogBoxService.show(getVariMessage(this.lang(),  data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
			} else if (!listNullOrEmpty(data.elements)) {
				for (let element of data.elements) {
					let elementToView: TipQaUiElement = this.prepareElementToDisplay(element);
					if (!this.auditCustomElementListByScreenName.has(element.screenName)) {
						this.auditCustomElementListByScreenName.set(element.screenName, []);
					}
					this.auditCustomElementListByScreenName.get(element.screenName).push(elementToView);
				}
			}
		});
  }

  prepareElementToDisplay(element: CustomElementDTO): TipQaUiElement {
    let elementToView: TipQaUiElement = element as TipQaUiElement;
    elementToView.id = elementToView.elementId;
    elementToView.isRequired = elementToView.isRequired === "T";
    elementToView.isReadOnly = true;
    elementToView.isVisible = true;
    elementToView.isCustomElement = true;
    if (elementToView.attributes) {
      let attributesObj = JSON.parse(elementToView.attributes);
      for (let key in attributesObj) {
        if (key == 'dropdownselection') {
          elementToView[key] = attributesObj[key].map(element => {
              return element.trim().length > 0 ? element.trim() : element;
          });
        } else {
          elementToView[key] = attributesObj[key];
        }
      }
    }
    elementToView.dataSource = this.auditCustomElementDataObj;
    elementToView.bindValue = elementToView.elementId;
    elementToView.bindValue2 = element.elementId + 'ev2';
    elementToView.bindValue3 = element.elementId + 'ev3';
    if (elementToView.maxLimitTc) {
      elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
    }
    if (elementToView.elementType === 'attachmentbarWithTextarea') {
      elementToView.attachmentSettings = this.getAttachmentSettings();
    } else if (elementToView.elementType == 'datetime') {
      elementToView.elementType = 'datetimewithstamp';
    } else if (elementToView.elementType === 'timeControlled') {
      elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
    }
    return elementToView;
  }

  getAttachmentSettings(): TipAttachmentSettings  {
    return {
      "isViewOnly": 				 true,
      "moduleType": 				 this.memoAttachModule,
      "canInsertAttachment": false,
      "maxAttachmentSize": 	 0,
      "allowProprietary": 	 false,
      "canShowProprietary":  false,
      "businessUnit": 			 this.userData.businessUnit,
      "attachmentGrp": 			 0,
      "viewingDoc": 				 false
    };
  }

  loadDataSegmentAndAssignToElements(auditTrailIndex: number, screenName: string, selectedAuditRecord: any): void {
      let elementIdList = [];
      if (this.auditCustomElementListByScreenName.get(screenName)) {
        elementIdList = this.auditCustomElementListByScreenName.get(screenName).map(element => element.elementId);
      }

      this.loadAuditCustomElementsData(auditTrailIndex, screenName, selectedAuditRecord).then(() => {
        let customElementsData: any[] = [];
        elementIdList.forEach(elementId => {
          let maxDataSegmentDocRevision = Math.max(...this.auditCustomElementDataListByAuditIndex.get(auditTrailIndex).map(elementData => {
            return (
							elementData.elementId != elementId ||
							elementData.docRevision > selectedAuditRecord.revision ||
							!this.customDataParams.filterConditions(elementData, selectedAuditRecord)
            ) ? -1 : elementData.docRevision;
          }));

          if (maxDataSegmentDocRevision && maxDataSegmentDocRevision != -1) {
            let segmentListByCurrentElementId: any[] = this.auditCustomElementDataListByAuditIndex.get(auditTrailIndex).filter(elementData => {
              return (
								elementData.elementId == elementId &&
								elementData.docRevision == maxDataSegmentDocRevision &&
								this.customDataParams.filterConditions(elementData, selectedAuditRecord)
              );
            });

            let maxDataSegmentRevision = Math.max(...segmentListByCurrentElementId.map(element => element.revision));
            segmentListByCurrentElementId = segmentListByCurrentElementId.filter(element => element.revision == maxDataSegmentRevision);

            if (!listNullOrEmpty(segmentListByCurrentElementId)) {
              customElementsData.push(segmentListByCurrentElementId[0]);
            }
          }
        });

        this.auditCustomElementDataObj = {};
        this.assignAuditCustomDataToElement(customElementsData, auditTrailIndex).then(() => {
					this.auditCustomElementListByAuditIndex.get(auditTrailIndex).forEach((element) => element.dataSource = this.auditCustomElementDataObj);
        });
      });
  }

  loadAuditCustomElementsData(auditTrailIndex: number, screenName: string, selectedAuditRecord: any): Promise<void> {
      let elementIdList = [];
      if (this.auditCustomElementListByScreenName.get(screenName)) {
        elementIdList = this.auditCustomElementListByScreenName.get(screenName).map(element => element.elementId);
        this.auditCustomElementListByAuditIndex.set(auditTrailIndex, lodash.cloneDeep(this.auditCustomElementListByScreenName.get(screenName)));
      }

      if (this.auditCustomElementDataListByAuditIndex.get(auditTrailIndex)) {
        return Promise.resolve();
      }

      if (listNullOrEmpty(elementIdList)) {
        this.auditCustomElementDataListByAuditIndex.set(auditTrailIndex, []);
        return Promise.resolve();
			}

			let params: GenericCustomDataGetRequestDTO = {
				"elementIdList":  elementIdList,
				"moduleSn":       this.customDataParams.moduleSn,
				"screenName":     screenName,
				"moduleName":     this.auditTrailModule,
				"businessUnit":   selectedAuditRecord.businessUnit,
				"fromAuditTrail": true
			};
			return firstValueFrom(this.tipSharedService.angularDataService.getSavedCustomElementData(params).pipe(map(response => response.body))).then(data => {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(getVariMessage(this.lang(), data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					this.auditCustomElementDataListByAuditIndex.set(auditTrailIndex, data.customElementsData ?? []);
				}
			});
  }

  assignAuditCustomDataToElement(customElementsData: any[], auditTrailIndex: number): Promise<void[]> {
    let allPromises: Promise<void>[] = [];
    for (let customData of customElementsData) {
      let element = this.auditCustomElementListByAuditIndex.get(auditTrailIndex).find(element => element.elementId == customData.elementId);
      switch (element.elementType) {
        case 'input':
        case 'checkbox':
        case 'dropdown':
        case 'radiogroup':
        case 'receiverInterface':
          this.auditCustomElementDataObj[customData.elementId] = customData.textValue;
          break;
        case 'textarea':
        case 'attachmentbarWithTextarea':
          allPromises.push(this.getMemoTextByMtsn(customData.textMtsn).then(data => {
              this.auditCustomElementDataObj[customData.elementId] = data.text;
          }));
          if (customData.attachmentGrp && element.attachmentSettings) {
              element.attachmentSettings.attachmentGrp = customData.attachmentGrp;
          }
          break;
        case 'number':
          this.auditCustomElementDataObj[customData.elementId] = customData.numberValue;
          break;
        case 'date':
        case 'datetime':
        case 'datetimewithstamp':
          this.auditCustomElementDataObj[customData.elementId] = frmtDateToDate(customData.dateValue);
          break;
        case 'timeControlled':
          this.auditCustomElementDataObj[customData.elementId] = customData.elapsedTime;
          this.auditCustomElementDataObj[customData.elementId + 'ev2'] = frmtDateToDate(customData.startTime, true);
          this.auditCustomElementDataObj[customData.elementId + 'ev3'] = frmtDateToDate(customData.endTime, true);
          break;
        }
    }
    return Promise.all(allPromises);
  }

  getMemoTextByMtsn(mtsn: number): Promise<MemoResponseDTO> {
      if (!mtsn) {
        return Promise.resolve({});
      }
      let params: MemoRequestDTO = {
        "businessUnit": this.userData.businessUnit,
        "moduleType":   this.memoAttachModule,
        "mtsn":         mtsn
      };
      return firstValueFrom(this.tipSharedService.angularDataService.getMemoText(params).pipe(map(response => response.body))).then(data => {
        return data ?? {};
      });
  }
  loadCriteriaCodesList(businessUnit: string, risn?: number) {
    if (this.auditTrailModule === 'RI' && risn) {
      let params: RICriteriaRequestDTO = {
        "businessUnit": businessUnit,
        "risn": risn,
        "initialize": false
      };

      firstValueFrom(this.tipSharedService.angularDataService.getRiCriteriaList(params).pipe(
        map(response => response.body)
      )).then(data => {
       if (data.message) {
          this.criteriaCodesList = [];
          this.currentCriteriaIndex = -1;
          this.currentCriteriaCode = '';
          this.currentCriteriaDesc = '';
        } else if (data.riCriteriaRecords && data.riCriteriaRecords.length > 0) {
          data.riCriteriaRecords.forEach((criteria, index) => {
            console.log(`[${index}] critCode: "${criteria.critCode}", critDesc: "${criteria.critDesc}", critType: "${criteria.critType}"`);
          });

          // Map the actual criteria data - take all criteria that have a criteria code
          this.criteriaCodesList = data.riCriteriaRecords
            .filter(criteria => criteria.critCode && criteria.critCode.trim() !== '')
            .map(criteria => ({
              code: criteria.critCode,
              description: criteria.critDesc || 'No Description',
              critType: criteria.critType,
              critSn: criteria.critSn,
              critRev: criteria.critRev || 1
            }));
          if (this.criteriaCodesList.length > 0) {
            this.currentCriteriaIndex = 0;
            this.updateCurrentCriteriaDisplay();
            setTimeout(() => {
              this.filterCriteriaAuditDataLocally();
              this.updateCriteriaAuditGrid();
            }, 800);
          } else {
            this.criteriaCodesList = [];
            this.currentCriteriaIndex = -1;
            this.currentCriteriaCode = '';
            this.currentCriteriaDesc = '';
          }
        } else {
          this.criteriaCodesList = [];
          this.currentCriteriaIndex = -1;
          this.currentCriteriaCode = '';
          this.currentCriteriaDesc = '';
        }
      }).catch(error => {
        this.criteriaCodesList = [];
        this.currentCriteriaIndex = -1;
        this.currentCriteriaCode = '';
        this.currentCriteriaDesc = '';
      });
    }
  }


  updateCurrentCriteriaDisplay() {
    if (this.criteriaCodesList.length > 0 && this.currentCriteriaIndex >= 0 && this.currentCriteriaIndex < this.criteriaCodesList.length) {
      this.currentCriteriaCode = this.criteriaCodesList[this.currentCriteriaIndex].code;
      this.currentCriteriaDesc = this.criteriaCodesList[this.currentCriteriaIndex].description;
    }
  }

  private getCriteriaAuditTrailIndex(): number {
    if (!this.allAuditTrails) return -1;

    return this.allAuditTrails.findIndex(trail =>
      trail.tableName && (
        trail.tableName.includes('Criteria') ||
        trail.tableName.includes('RiResultAudit') ||
        trail.tableName.includes('RiSrcResultAudit')
      )
    );
  }
  private filterCriteriaAuditDataLocally() {
    if (!this.originalCriteriaAuditData || this.originalCriteriaAuditData.length === 0) {
      return;
    }

    if (this.criteriaCodesList.length === 0 || this.currentCriteriaIndex < 0) {
      this.allCriteriaAuditData = [...this.originalCriteriaAuditData];
      return;
    }

    const currentCriteria = this.criteriaCodesList[this.currentCriteriaIndex];
    this.allCriteriaAuditData = this.originalCriteriaAuditData.filter(record => {
      return record.critCode === currentCriteria.code &&
             record.critSn === currentCriteria.critSn &&
             record.critRev === currentCriteria.critRev;
    });
  }

  private updateCriteriaAuditGrid() {
    const criteriaIndex = this.getCriteriaAuditTrailIndex();
    if (criteriaIndex >= 0 && this.allAuditTrails[criteriaIndex]) {
      this.auditTrailGridData[criteriaIndex] = this.allCriteriaAuditData;
      this.allAuditTrails[criteriaIndex].rowData = this.allCriteriaAuditData;
      if (this.auditGridComponents && this.auditGridComponents.toArray()[criteriaIndex]) {
        const gridComponent = this.auditGridComponents.toArray()[criteriaIndex];
        setTimeout(() => {
          gridComponent.getGridInstance().refresh();
          gridComponent.getGridInstance().repaint();
        }, 100);
      }
    }
  }

  navigateToFirstCriteria() {
    if (this.criteriaCodesList.length > 0) {
      this.currentCriteriaIndex = 0;
      this.updateCurrentCriteriaDisplay();
      this.filterCriteriaAuditDataLocally();
      this.updateCriteriaAuditGrid();
    }
  }

  navigateToPreviousCriteria() {
    if (this.criteriaCodesList.length > 0 && this.currentCriteriaIndex > 0) {
      this.currentCriteriaIndex--;
      this.updateCurrentCriteriaDisplay();
      this.filterCriteriaAuditDataLocally();
      this.updateCriteriaAuditGrid();
    }
  }

  navigateToNextCriteria() {
    if (this.criteriaCodesList.length > 0 && this.currentCriteriaIndex < this.criteriaCodesList.length - 1) {
      this.currentCriteriaIndex++;
      this.updateCurrentCriteriaDisplay();
      this.filterCriteriaAuditDataLocally();
      this.updateCriteriaAuditGrid();
    }
  }

  navigateToLastCriteria() {
    if (this.criteriaCodesList.length > 0) {
      this.currentCriteriaIndex = this.criteriaCodesList.length - 1;
      this.updateCurrentCriteriaDisplay();
      this.filterCriteriaAuditDataLocally();
      this.updateCriteriaAuditGrid();
    }
  }

  isFirstCriteria(): boolean {
    return this.currentCriteriaIndex <= 0;
  }

  isLastCriteria(): boolean {
    return this.currentCriteriaIndex >= this.criteriaCodesList.length - 1;
  }
}

export type AuditTrailCustomDataParams = {
  moduleFk: number,
  moduleRev: number,
  moduleSn: number,
  filterConditions: (elementData: any, selectedAuditRecord: any) => boolean
}
