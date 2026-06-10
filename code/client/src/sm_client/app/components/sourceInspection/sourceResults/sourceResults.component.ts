import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxChartModule } from 'devextreme-angular/ui/chart';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SourceInspectionDomain } from "../sourceInspection.domain";
import { SourceInspectionService } from "../sourceInspection.service";
import { SourceInspectionCommonController } from "../sourceInspectionCommon.controller";
import { SourceResultsService } from "./sourceResults.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { Properties } from "devextreme/ui/html_editor";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import * as lodash from 'lodash';
import moment from "moment";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GStandardText } from "src/sm_client/app/common/dataservice/domain/gStandardText.model";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipZoomMemoFormComponent, ZoomElementDataType } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { DomSanitizer } from "@angular/platform-browser";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { ReassignSiRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignSiRequestDTO.model";
import { GDefectCodes } from "src/sm_client/app/common/dataservice/domain/gDefectCodes.model";
import { GOperationStatus } from "src/sm_client/app/common/dataservice/domain/gOperationStatus.model";
import { SiIdentificationResponseDTO } from "src/sm_client/app/common/dataservice/dto/siIdentificationResponseDTO.model";
import { RiSetup } from "src/sm_client/app/common/dataservice/domain/riSetup.model";
import { SiSerialDTO } from "src/sm_client/app/common/dataservice/dto/siSerialDTO.model";
import { SourceInspectionCriteriaDTO } from "src/sm_client/app/common/dataservice/dto/sourceInspectionCriteriaDTO.model";
import { NonconformanceListDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceListDTO.model";
import { GSkillsToEmp } from "src/sm_client/app/common/dataservice/domain/gSkillsToEmp.model";
import { RiRecord } from "src/sm_client/app/common/dataservice/domain/riRecord.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
@Component({
    selector: 'source-results',
	templateUrl: './sourceResults.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        DxChartModule,
        GridComponent,
        FormsModule,
        ReassigneeFindFormComponent,
        TipZoomMemoFormComponent
    ]
})
export class SourceResultsComponent extends SourceInspectionCommonController implements OnInit, AfterViewInit, OnDestroy {
    stateName: string;
    fromState: string;
    instructions: string;
    defaultContacts: SupplierContactDTO[];
    sourceResultsGenericName: string;
    standardTextGridContainer: string;
    instructionAttachSettings: TipAttachmentSettings;
    resultRemarks: string;
    initialRemarks: string;
    resultAttachSettings: TipAttachmentSettings;
    inspectorRemarks: string;
    initialInspectorRemarks: string;
    inspectorRemarksAttachSettings: TipAttachmentSettings;
    standardTextAttachSettings:TipAttachmentSettings;
    ncAttachSettings: TipAttachmentSettings;
    defectCodes: GDefectCodes[];
    operationStatus: GOperationStatus[];
    isSerialized: boolean;
    recordIsViewOnly: boolean;
    recordIsLocked: boolean;
    gridCanEdit: boolean;
    siResultsData: SiIdentificationResponseDTO;
    siConfigData: RiSetup;
    sourceResultsGridConfig: TipGridConfig<any>;
    gridLayout: any;
    siCriteriaDTO: any[];  //SourceInspectionCriteriaDTO
    entryStateParameters: any;
    data: any;
    changedRow: any = {};
    isRowUpdated: boolean;
    currentRowIsReadOnly: boolean;
    measurePassQty: number;
    measureFailQty: number;
    sourceResultsGridContainer: string;
    sourceResultsgridCanEdit: boolean;
    criteriaErrorModalAllowsUserToContinue: boolean;
    failedCriteria: SourceInspectionCriteriaDTO[];
    failedCritList: SourceInspectionCriteriaDTO[];
    ncExists: boolean;
    openNcData: NonconformanceListDTO[];
    saveMode: string;
    saveInspectionRowRequestDTO: any;
    focusId: string;
    validations: any;
    MAX_MEASUREMENT: number;
    remElement: ZoomElementDataType;
    suppressCriteria: boolean;
    instElement: ZoomElementDataType;
    inspRemElement: ZoomElementDataType;
    readOnly: boolean;
    sourceResultsGridHelper: GridHelper;
    StopNav: boolean;
    serialList: SiSerialDTO[];
    serialDisplayList: {serialNum: string}[];
    siCritGridData: SourceInspectionCriteriaDTO[] = [];
    originalSiCritGridData: SourceInspectionCriteriaDTO [];
    inpsectionImage: string;
    isRecordToolsHidden: boolean;
    currentCriteria: any;
    employeeSkills: GSkillsToEmp;
    defectCode: any;
    errorMessage: string;
    siRecord: RiRecord;
    siResultData: SiIdentificationResponseDTO;
    standardTextModalValue: string;
    standardTextGridConfig: TipGridConfig<any>;
    zoomElement: ZoomElementDataType;
    standardTextGridData: GStandardText[];
    stateParams: any;
    thisContext: any;
    isAttachmentRevised: string;
    upper: any;
	standardTextAttachTemplate: number;

    @ViewChild(GridComponent) standardTextGridComponent: GridComponent;
    @ViewChild(GridComponent) sourceResultsGridComponent: GridComponent;

    @ViewChild("instructionAttachment") instructionAttachment: TipAttachmentBarComponent;
    @ViewChild("resultsAttachment") resultsAttachment: TipAttachmentBarComponent;
    @ViewChild("instructionMemoAttachment") instructionMemoAttachment: TipAttachmentBarComponent;
    @ViewChild("standardTextAttachment") standardTextAttachment: TipAttachmentBarComponent;

    @ViewChild("configMemo") configMemoHtmlEditor: DxHtmlEditorComponent;
    @ViewChild("resultsMemo") resultsMemoHtmlEditor: DxHtmlEditorComponent;
    @ViewChild("instructionMemo") instructionRemarksHtmlEditor: DxHtmlEditorComponent;

    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;

    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(element);
    }

    constructor(public sourceResultsService: SourceResultsService, domain: SourceInspectionDomain, tipSharedService: TipSharedService, sourceInspectionService: SourceInspectionService, private domSanitizer: DomSanitizer, router: Router)  {
        super("sourceInspection", sourceInspectionService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain, 'SI_RECORD_CHANGED', () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(),  {});
            this.activate();
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_SI_RECORD', () => {
            this.saveButtonClick();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_CHANGES', () => {
            this.cancelChanges();
        });

    }

    ngAfterViewInit(): void {
        this.sourceResultsGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.sourceResultsGridContainer,
            this.sourceResultsGenericName, this.sourceResultsGridComponent.getGridInstance());
        this.sourceResultsGridConfig = this.listGridConfig();
        this.setEditorConfig();
        
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        this.thisContext = this;
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        this.instructions = "";
        this.defaultContacts = [];
        this.inpsectionImage = TRANSPARENT_IMAGE;
        this.sourceResultsGenericName = GRID_CONTAINERS_GENERIC_NAMES.SOURCE_INSPECTION_RESULT_GENERIC_NAME;
        this.standardTextGridContainer = 'standardTextGridContainer';
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.resultRemarks = "";
        this.initialRemarks = "";
        this.inspectorRemarks = "";
        this.initialInspectorRemarks = "";      
        this.defectCodes = [];
        this.operationStatus = [];
        this.isSerialized = this.getUser().getIsSerialized();
        this.recordIsViewOnly = false;
        this.recordIsLocked = false;
        this.gridCanEdit = null;
        this.siResultsData = this.domain.getDomainData();
        this.siConfigData = this.domain.getSiConfig();
        this.initAttachmentSettings();
        this.gridLayout = {};
        this.siCriteriaDTO = [];
        this.entryStateParameters = {};
        this.data = {};
        this.changedRow = {};
        this.warningMessage = "";
        this.isRowUpdated = false;
        this.setCanSave(false);
        this.setCanCancel(false);
        this.currentRowIsReadOnly = false;
        //     this.suppressCriteria = false;  //JPC 5/2/16 ID#32409 for suppressed Criteria via operation status, this signals the results text is read only.
        //     this.isCollapsed = true;  //Insert Criteria insert instructions box.

        //this.fromState = stateParams.fromState;
        this.measurePassQty = 0;
        this.measureFailQty = 0;
        this.sourceResultsGridContainer = 'sourceResultsGridContainer';
        this.sourceResultsgridCanEdit = true;
        this.data = null;
        this.criteriaErrorModalAllowsUserToContinue = false;
        //     this.toolNumEntry = { toolNum: "", toolNumDesc: "", toolBeingValidated: false };  //Tool entered on record tools dialog
        //     this.criteriaToolUsageData = [];  //Dataset used by the record tools grid.
        //     this.currentCriteriaRow = {};  //Current criteria row selected by user. used for async events.
        //     this.ipToolUsageGridConfiguration = null;
        //     //Current criteria row selected.  Master criteria records vs child measurement records.
        //     this.currentCriteria = {
        //         critCode: "",
        //         critSN: 0,
        //         critType: ""
        //     };
        this.failedCriteria = [];
        this.failedCritList = [];
        this.ncExists = false;
        this.openNcData = null;
        this.saveMode = null;
        this.saveInspectionRowRequestDTO = this.getSaveRequestDTO();
        //red-borders
        this.focusId = "";
        this.setValidation();
        this.MAX_MEASUREMENT = 9999999; //number(13,6
        if (this.fromState == "/ncdiscrepancy") {
            this.siRecord = this.domain.siCritData.riRecord; 
            this.getSIRecords();
        } else {
            this.loadSICriteriaGrid();
            this.activate();
        }

        this.setZoomElement();

    }

    setEditorConfig(): void {
        this.getEditorConfigForInspRem();
        this.getEditorConfigForResult();
        this.getEditorConfigForIns();
    }

    setValidation(): void {
        this.validations = {
            "resultRemarks": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "inspectorRemarks": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            }
        };
    }

    setZoomElement(): void {
        this.remElement = {
            "id":            "taremark",
            "isReadOnly":    this.currentRowIsReadOnly || this.suppressCriteria || this.recordIsViewOnly,
            "dataSource":    this,
            "bindValue":     "resultRemarks",
            "ngChangeEvent": this.resultsRemarksChanged.bind(this)
        };

        this.instElement = {
            "id":         "tainstruct",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "instructions"
        };

        this.inspRemElement = {
            "id":            "tainspremark",
            "isReadOnly":    this.recordIsViewOnly,
            "dataSource":    this,
            "bindValue":     "inspectorRemarks",
            "ngChangeEvent":  this.inspectorRemarksChanged.bind(this)
        };
    }

    initAttachmentSettings(): void {
        this.instructionAttachSettings = {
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
        
        this.resultAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        
        this.inspectorRemarksAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        
        this.standardTextAttachSettings = {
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
        
        this.ncAttachSettings = {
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
    }

    getSaveRequestDTO() {
        return {
            "risn":                                0,
            "businessUnit":                        "",
            "isCompleting":                        false,
            "isSaving":                            false,
            "isCriteriaRowSaving":                 false,
            "inspStatus":                          "S",
            "qtyAccepted":                         0,
            "qtyRejected":                         0,
            "whoModified":                         "",
            "dateModified":                        null,
            "hostOrderNumber":                     0,
            "riCrit":                              [],
            "serialNumbers":                       [],
            "inspBy":                              "",
            "supplier":                            "",
            "isInspectorRemarksRevised":           "F",
            "inspectorRemarks":                    "",
            "isInspectorRemarksAttachmentRevised": "F",
            "inspectorRemarksAttachmentGrp":       0
        }
    }

    unlockInspection(isCleanup: boolean): void {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "whoModified":  this.userData.loginId,
            "risn":         this.siResultsData.risn
        };
        // TODO: Fix hlog usage - $log.info('params: ' + params);
        this.sourceResultsService.unlockSourceInspection(params, isCleanup).subscribe();
    }

    lockInspection(): void {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "whoModified":  this.userData.loginId,
            "risn":         this.siResultsData.risn
        };

        if (!this.readOnly) {
            this.sourceResultsService.lockSourceInspection(params).subscribe();
        }
    }

    valueChanged(): void {
        this.isRowUpdated = true;
        this.setCanSave(!this.recordIsViewOnly);
        this.setCanCancel(!this.recordIsViewOnly);
    }

    saveResultAttachments(attachmentGrp: number) {
        // TODO: Fix hlog usage - $log.info('saveResultAttachments');
        // not needed for here like it is in Nc, not sure why viewing in IP doesn't run the save event but it does in NC.
        // if (this.instructionAttachSettings.viewingDoc || this.resultAttachSettings.viewingDoc || this.standardRemarkAttachSettings.viewingDoc) {
        //     this.instructionAttachSettings.viewingDoc = false;
        //     this.resultAttachSettings.viewingDoc = false;
        //     this.standardRemarkAttachSettings.viewingDoc = false;
        // }
        // else {
        //let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();

        let rows = this.sourceResultsGridComponent.getGridInstance().getSelectedRowsData(); 
        let updatedRow = rows[0];

        updatedRow.resultAttachmentGrp = attachmentGrp;

        this.saveRow(updatedRow, true);

        //Update all other rows for this criteria in memory.  No need to update the database.
        let critList = this.siCriteriaDTO.filter(c => {
            return (c.critCode === updatedRow.critCode) && (c.critSN === updatedRow.critSN) && (c.critType === updatedRow.critType);
        });
        critList.forEach(row => {
            row.resultAttachmentGrp = attachmentGrp;
        });
        // }
    }

    saveInspectorRemarksAttachments(attachmentGrp: number) {
        // TODO: Fix hlog usage - $log.info('saveInspectorRemarksAttachments');
        this.saveInspectionRowRequestDTO.isInspectorRemarksAttachmentRevised = "T";
        this.saveInspectionRowRequestDTO.inspectorRemarksAttachmentGrp = attachmentGrp;
        this.saveInspection();
    }

    ncDiscrepancyAttachments(attachmentGrp: number) {
        // TODO: Fix hlog usage - $log.info('ncDiscrepancyAttachments');

        let rows = this.sourceResultsGridComponent.getGridInstance().getSelectedRowsData();

        let updatedRow = rows[0];

        updatedRow.ncDiscrepancyAttachmentGrp = attachmentGrp;

        this.saveRow(updatedRow, true);

        //Update all other rows for this criteria in memory.  No need to update the database.
        let critList = this.siCriteriaDTO.filter(c => {
            return (c.critCode === updatedRow.critCode) && (c.critSN === updatedRow.critSN) && (c.critType === updatedRow.critType);
        });
        critList.forEach(row => {
            row.ncDiscrepancyAttachmentGrp = attachmentGrp;
        });
        // }
    }

    activate() {
        super.activate();
        //Do we need to check on three parms for this.
        // if (angular.isObject(this.stateParams.data)) {
        //make sure we have these
        this.entryStateParameters = this.stateParams.data ? this.stateParams.data : {}; 
        //these are called in parallel

        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.resultAttachSettings);
        this.setupAttachBars(this.standardTextAttachSettings);
        this.setupAttachBars(this.ncAttachSettings);
        //this.setupAttachBars(this.standardRemarkAttachSettings);
        this.setupAttachBars(this.inspectorRemarksAttachSettings);

        this.getGridAndData();
        this.applyMenuItemAccess();
        this.validateSetUp();
        this.lockInspection();

        this.loadInspectorRemarksMemo();

        //this.getStandardRemarkGridAndData();
        // this.getCommonCriteriaLookup();
        // this.getIPRecordToolsGridSettings();
        // this.createNcPromptGridConfiguration = this.renderCreateNcPromptGrid();
        //  }
    }

    saveButtonClick() {
        this.appendResultAttachments();
        if (!this.recordIsViewOnly) {
            console.log($("#resultsMemo").val());
            this.saveInspection().then(result => {
                //check to see if we are already displaying a modal.
                //We don't want to display another modal or navigate the screen if a modal is already showing

                if (!this.criteriaErrorModalAllowsUserToContinue) {
                    //after we save the record, check to see
                    //if we have any valid criteria with defect codes assigned.
                    //if so, ask the user if they want t create a nonconformance.
                    this.validateCriteria();
                    this.getAvailableNcCriteria();
                    if (this.failedCriteria.length > 0) {
                        let warningMessage = " There are available defect criteria, would you like to create a Nonconformance?";
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                            if(res == this.enums.MESSAGE_DIALOG_BOX.NO) {
                                this.clickCreateNcQuestionCancel();
                            } else {
                                this.createNewNC();
                            }
                        })
                    } else {
                        if (!this.StopNav) {
                            this.NavBack();
                        } else {
                            this.StopNav = false;
                        }
                    }
                }
            });
        } else {
            this.NavBack();
        }
    }

    inspectionCompleteClick() {
        let dataGrid = this.sourceResultsGridComponent.getGridInstance();
        //$("#gridContainer").dxDataGrid('instance').saveEditData();
        dataGrid.saveEditData();
        if (this.isRowUpdated) { //Memo may be updated only.
            let rows = dataGrid.getSelectedRowsData();
            let currentRow = rows[0];
            this.processResultsRemarks(currentRow);
        }

        this.processInspectorRemarks();

        //Validations.
        // SI complete validations:
        // -	check that all criteria have been given a attribute or measurement
        // -    pass + fail is not > sample size.
        // -	all criteria status have been populated
        // -	all failed criteria have a defect code
        // -    based on security, make sure result text has been entered.
        // -    A user can complete an inspection when the RI PwAdmin Security value allowCompleteInspection = ‘T’
        //reset validation state.
        for (var obj in this.validations) {
            this.validations[obj].invalid = false;
            this.validations[obj].tooltip = "";
        }
        var validationMessage = "";
        var someCriteriaFailed = false;
        var someCriteriaHasWarning = false;
        //Reset failed rows.
        //$("#gridContainer").dxDataGrid('instance').clearFilter();
        dataGrid.clearFilter();
        this.siCriteriaDTO.forEach(row => {
            row.failed = false;
        });

        // -	check that all criteria have been given a attribute or measurement
        let failedCrit: any = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validateMeasureRecorded(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Missing a measurement or attribute. \n");
            someCriteriaFailed = true;
        }
        // -  pass + fail is not > sample size.
        failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validatePassFail(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Pass + Fail quantities are less than the Sample Size. \n");
            someCriteriaFailed = true;
        }
        //Pass + Fail can't be more than the Lot Qty.
        failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validatePassFailForLotQty(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Pass + Fail quantities are greater than the Inspection's Lot Quantity. \n");
            someCriteriaFailed = true;
        }
        //Attribute or Measurement is failed, but failed qty is not > 0.
        failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validateMeasurementFailQty(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Fail quantity should be greater than zero for a failed measurement/attribute value.\n");
            someCriteriaFailed = true;
        }
        // -	all criteria status have been populated
        failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validateOperationStatus(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Missing a Status Code. \n");
            someCriteriaFailed = true;
        }
        // -	all failed criteria have a defect code
        failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validateDefectCode(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Missing a Defect Code. \n");
            someCriteriaFailed = true;
        }
        if (this.isSerialized) {
            // - serial number is assigned to only one piece
            failedCrit = this.siCriteriaDTO.filter(row => {
                let failed = false;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    failed = this.validateOnePiecePerSerial(row);
                }
                return failed;
            });
            if (failedCrit.length > 0) {
                validationMessage = validationMessage.concat("A single serial number cannot be assigned to more than one piece. Please review serial number and pieces column. \n"); // bk 10/12/2016 #33571
                someCriteriaFailed = true;
            }
            // -	piece only uses one serial number
            failedCrit = this.siCriteriaDTO.filter(row => {
                let failed = false;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    failed = this.validateOneSerialPerPiece(row);
                }
            });
            if (failedCrit.length > 0) {
                validationMessage = validationMessage.concat("Piece contains more than one serial number. \n");
                someCriteriaFailed = true;
            }
            // -	 all serial numbers have been used
            failedCrit = this.validateAllSerialNumbersUsed();
            if (failedCrit) {
                validationMessage = validationMessage.concat("One or more serial numbers have not been used. \n");
                someCriteriaFailed = true;
            }
        }
        // -    based on security, make sure result text has been entered.
        if (this.data.riSetup.reqResultText.toUpperCase() != "N") {
            failedCrit = this.siCriteriaDTO.filter(row => {
                let ok = true;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    ok = row.result ? row.result.length > 0 : false;
                }
                if (!ok) {
                    row.failed = true;
                }
                return !ok;
            });
            if (failedCrit.length > 0) {
                this.validations.resultRemarks.invalid = true;
                this.focusId = "resultsMemo";
                switch (this.data.riSetup.reqResultText.toUpperCase()) {
                    case "P":
                        validationMessage = validationMessage.concat("A Result Description must be entered. \n");
                        someCriteriaFailed = true;
                        this.validations.resultRemarks.tooltip = "A Result Description must be entered.";
                        break;
                    case "M":
                        validationMessage = validationMessage.concat("Warning: A Result Description must be entered. \n");
                        someCriteriaHasWarning = true;
                        this.validations.resultRemarks.tooltip = "Warning: A Result Description must be entered.";
                        break;
                    default:
                        // TODO: Fix hlog usage - $log.warn("Unknown riSetup.reqResultText type when evaluating criteria.");
                }
            }
        }
        if (this.isSerialized && this.data.riSetup.requireSerialMeasurements === 'T') {
            failedCrit = this.siCriteriaDTO.filter(row => {
                let failed = false;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    failed = this.validateSerialNumberExists(row);
                }
                return failed;
            });
            if (failedCrit.length > 0) {
                validationMessage = validationMessage.concat("Missing a Serial Number. ");
                someCriteriaFailed = true;
            }
        }

        if (this.data.riSetup.reqInspectorRemarks.toUpperCase() != "N" && this.inspectorRemarks.length == 0) {
            this.validations.inspectorRemarks.invalid = true;
            this.focusId = "inspectorRemarksMemo";
            switch (this.data.riSetup.reqInspectorRemarks.toUpperCase()) {
                case "P":
                    validationMessage = validationMessage.concat("Inspector Remarks must be entered. \n");
                    this.validations.inspectorRemarks.tooltip = "Inspector Remarks must be entered.";
                    break;
                case "M":
                    validationMessage = validationMessage.concat("Warning: Inspector Remarks must be entered. \n");
                    this.validations.inspectorRemarks.tooltip = "Warning: Inspector Remarks must be entered.";
                    break;
                default:
                    // TODO: Fix hlog usage - $log.warn("Unknown riSetup.reqInspectorRemarks type.");
            }
        }

        if (someCriteriaFailed || someCriteriaHasWarning) {
            // TODO: Fix hlog usage - $log.info("One or more criteria failed validation for one or more of the following reasons: ", validationMessage);
            this.warningMessage = "One or more criteria failed validation for one or more of the following reasons: \n".concat(validationMessage);
            //Filter grid for failed columns.
            // $("#Incomplete").prop("checked", true);
            this.setCriteriaFilterByIncomplete(true);
            //$("#gridContainer").dxDataGrid('instance').filter(["failed", "=", true]);
            dataGrid.filter([ "failed", "=", true ])
            setTimeout(() => {
                //$("#gridContainer").dxDataGrid('instance').selectRowsByIndexes([0]);
                dataGrid.selectRowsByIndexes([0]);
            }, 0);
            if (someCriteriaFailed) {
                this.warningMessage = this.warningMessage.concat("\nPlease review and correct before attempting a completion.");
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            } else if (someCriteriaHasWarning) {
                this.warningMessage = this.warningMessage.concat("\nSelecting OK will complete the inspection, while Cancel will allow correcting before attempting the completion");
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(res => {
                    if(res == this.enums.MESSAGE_DIALOG_BOX.CANCEL) {
                        this.clickInspectionCompleteConfirmCancel();
                    } else {
                        this.clickInspectionCompleteConfirmOk();
                    }
                })
            }
        } else {
            if (this.validations.inspectorRemarks.invalid) {
                // TODO: Fix hlog usage - $log.info("Inspector Remarks must be entered.");
                this.warningMessage = validationMessage;
                if (this.data.riSetup.reqInspectorRemarks.toUpperCase() == "P") {
                    this.warningMessage = this.warningMessage.concat("\nPlease review and correct before attempting a completion.");
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else {
                    this.warningMessage = this.warningMessage.concat("\nSelecting OK will complete the inspection, while Cancel will allow correcting before attempting the completion");
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(res => {
                        if(res == this.enums.MESSAGE_DIALOG_BOX.CANCEL) {
                            this.clickInspectionCompleteConfirmCancel();
                        } else {
                            this.clickInspectionCompleteConfirmOk();
                        }
                    })
                }
            } else {
                this.doInspectionComplete();
            }
        }
    }

    clickInspectionCompleteConfirmOk() {
       
        this.doInspectionComplete();
    }

    clickInspectionCompleteConfirmCancel() {
        // TODO: Fix hlog usage - $log.info('clickInspectionCompleteConfirmCancel');
        if (this.focusId) {//set focus for validation.
            this.doFocus('#' + this.focusId);
            this.focusId = "";
        }
    }

    doInspectionComplete() {
        this.getAvailableNcCriteria(); //added a new method so the functionality could be called from multiple places
        // TODO: Fix hlog usage - $log.info("Failed criteria available for NC generation. NavToNcCriteriaSelect");
        if (this.failedCriteria.length > 0) {
            //if we have failed criteria and only one serial number, then check for open NCs
            //related to the work order and serial number. If there are open NCs, then prompt the user to update an NC.
            // If no NC exists, open the SiNcCriteriaSelect screen without prompting the user.
            if (this.isSerialized && this.serialList.length === 1) {
                this.sourceResultsService.getOpenNcData(this.data.orderNum, this.serialList[0].serialNum, this.data.businessUnit).then(result => {
                    if (result.nonconformanceList.length > 0) {
                        this.openNcData = result.nonconformanceList;
                        this.promptForNcCreation("complete");
                    } else {
                        setTimeout(() => {
                            this.openIpNcCriteriaSelect("save", null, null, "complete");
                        }, 250);
                    }
                });
            } else {
                this.openIpNcCriteriaSelect("save", null, null, "complete");
            }
        } else {
            //No Failed Criteria!  And no unused failed criteria.
            //Tell Server Inspection Complete.
            // TODO: Fix hlog usage - $log.info('SI Complete: No failed criteria or all failed criteria have been used in NC(s). Complete the SI.');
            this.saveInspectionRowRequestDTO.isCompleting = true;
            this.saveInspectionRowRequestDTO.qtyAccepted = this.data.lotQty; // set SI qtys
            this.saveInspectionRowRequestDTO.qtyMrb = 0; //set SI qtys
            return this.saveInspection().then((result) => {
                this.saveInspectionRowRequestDTO.isCompleting = false;
                this.domain.siInitData.riRecord = result.siRecord;
                this.domain.addSiData(result.siRecord);
                super.setHeaderInfo(result.siRecord);
                this.setScreenReadOnlyFlag();
                this.NavBack();
            });
        }
    }

    //Added the parameters - processMode (can be save or update - update indicates we want to update an existing NC),
    //ncStatus is the status of the NC we want to update, ncNumber is the number of the NC we want to update, and saveMode
    //is used to indicate if we are saving the inspection or trying to complete the inspection.
    openIpNcCriteriaSelect(processMode: string, ncStatus: string, ncNumber: string, saveMode: string) {
        //check to see if there are any criteria that have not passed validation
        let critList = [];
        critList = this.siCriteriaDTO.filter(c => {
            return (c.failed == true);
        });
        const param = {
            "ipDetailEntryStateParameters": this.entryStateParameters,
            "saveInspectionRowRequestDTO":  null,
            "failedCriteria":               this.failedCriteria,
            "siRecordData":                 {
                "poNumber":            this.data.riRecord.poNumber,
                "supplier":            this.data.riRecord.supplier,
                "siteCode":            this.data.riRecord.siteCode,
                "releaseNum":          this.data.riRecord.releaseNum,
                "partNumber":          this.data.riRecord.partNumber,
                "lineNumber":          this.data.riRecord.lineNumber,
                "operationCode":       this.data.operation,
                "stepOrder":           this.data.stepOrder,
                "stepOrderSub":        this.data.subStepOrder,
                "serialList":          this.data.serialList,
                "isSerialized":        this.isSerialized,
                "lotQty":              this.data.lotQty,
                "businessUnit":        this.data.businessUnit,
                "loginId":             this.data.loginId,
                "risn":                this.data.risn,
                "factoryCode":         this.data.factoryCode, // use SI fields to create NC.
                "location":            this.data.location,
                "programCode":         this.data.programCode,
                "workCenter":          this.data.workCenter,
                "contract":            this.data.contract,
                "commRefNum":          this.data.commRefNum,
                "project":             this.data.project,
                "partCriticalityCode": this.data.partCriticalityCode,
                "drawingRev":          this.data.drawingRev,
                "siSetup":             { //make sure it picks up the correct memo.
                    "reqCritApproval": this.data.riSetup.reqCritApproval
                },
                "ipTypeObj": {
                    "critRmrkToNc":       this.data.riSetup.critRmrkToNc,
                    "critInstToNc":       this.data.riSetup.critInstToNc,
                    "critInstHeaderToNc": this.data.riSetup.critInstHeaderToNc,
                    "critRmrkHeaderToNc": this.data.riSetup.critRmrkHeaderToNc
                }
            },
            "measurementRows":      this.failedCritList,
            "allCriteriaUsed":      false,
            // used in the nc create screens to determine if we can complete the inspection
            //we do not want to complete the inspection if we have not processed all of the criteria
            "allCriteriaProcessed": critList.length == 0,
            // added new parameters for use in ipnccriteriaselect
            "processMode":          processMode,
            "ncStatus":             ncStatus,
            "ncNumber":             ncNumber,
            "saveMode":             saveMode
        };
        return this.saveInspection().then(result => { //Save any row data pending before generating NC just in case.
            //Pass save object without criteria so that when NC generation is done ipnccriteriaselect can complete the inspection.
            this.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
            this.saveInspectionRowRequestDTO.riCrit = [];
            param.saveInspectionRowRequestDTO = this.saveInspectionRowRequestDTO;
            console.log(param);
            this.navigate(['/app/sourceinspection/sourcenccriteriaselect'], { "data": param });
        });
    }

    getAvailableNcCriteria() {
        this.ncExists = false;
        let critList = [];
        //Create list of all failed criteria not already used in a NC.
        critList = this.siCriteriaDTO.filter(c => {
            let serialAvailable = false;
            //if serialized then find the criteria's serial number in seriallist
            if (this.isSerialized) {
                //if the serial number doesn't have a rincsn then the criteria can be used for nc generation.
                let riNcsn = 0;
                let found = false;
                for (let i = 0; i < this.serialList.length && !found; i++) {
                    if (this.serialList[i].serialNum === c.serialNumber) {
                        riNcsn = this.serialList[i].riNcsn;
                        found = true;
                    }
                }
                serialAvailable = riNcsn <= 0;
            }
            //set ncExists parameter to true if there is a NC associated to the criteria
            if (c.childNcsn > 0) {
                this.ncExists = true;
            }
            let criteriaHasNoChildNcsn = lodash.isUndefined(c.childNcsn) || c.childNcsn == null || c.childNcsn <= 0;
            return c.defectCode && c.measureFailQty > 0 && (criteriaHasNoChildNcsn || serialAvailable) && !c.failed;
        });
        this.failedCritList = critList;
        var prevCrit = {};
        //Only one row per criteria.  So only unique serialNumber, critCode, critSN, and critType combinations.
        critList.forEach(c => {
            var crit = {
                "critCode":   c.critCode,
                "critSN":     c.critSN,
                "critType":   c.critType,
                "critSerial": c.serialNumber
            };
            var diff = !lodash.isEqual(crit, prevCrit);
            if (diff) {
                prevCrit = crit;
                c.consumed = false; //Mark criteria as not yet used in a NC.
                this.failedCriteria.push(c);
            }
        });
    }

    //check that all criteria have been given a attribute or measurement
    validateMeasureRecorded(row) {
        const hasMeasure = lodash.isNumber(row.measure);
        const hasAttribute = row.attribute ? true : false;
        const validMeasure = ((row.measurementType != "V") || (row.measurementType === "V" && hasMeasure));
        const validAttribute = ((row.measurementType != "A") || (row.measurementType === "A" && hasAttribute));
        const ok = (validMeasure && validAttribute);
        if (!ok) {
            row.failed = true;
        }
        return !ok;
    }

    //pass + fail is not > sample size.
    validatePassFail(row) {
        let ok = true;
        if (!this.isSerialized && row.preloadQtyType === '1') {
            ok = (row.measurePassQty + row.measureFailQty) >= row.sampleSize;
        } else {
            ok = (row.measurePassQty + row.measureFailQty) == 1;
        }
        if (!ok) {
            row.failed = true;
        }
        return !ok;
    }

    //pass + fail is not <= Lot Qty.
    validatePassFailForLotQty(row) {
        let ok = (row.measurePassQty + row.measureFailQty) <= this.data.lotQty;
        if (!ok) {
            row.failed = true;
        }
        return !ok;
    }

    //validate failed qty for failed measurement. Returns True if the validation failed.
    criteriaMeasureAttributeIsFail(row) {
        return ((row.measurementType === 'A') && (row.attribute === "FAIL") ||
            ((row.measurementType === 'V') && !this.isMeasurementPass(row.measure, row.specMin, row.specMax, row.toleranceType)));
    }

    //If attribute or measurement indicates failure, the fail qty needs to be > 0.
    validateMeasurementFailQty(row) {
        let failed = false;
        if (this.criteriaMeasureAttributeIsFail(row)) {
            failed = row.measureFailQty <= 0;
        }
        if (failed) {
            row.failed = true;
        }
        return failed;
    }

    //criteria status have been populated
    validateOperationStatus(row) {
        let ok = false;
        if (row.operationStatus) {
            ok = true;
        }
        if (!ok) {
            row.failed = true;
        }
        return !ok;
    }

    //all failed criteria have a defect code
    validateDefectCode(row) {
        let ok = true;
        let failedMeasurement = this.criteriaMeasureAttributeIsFail(row);
        if ((row.measureFailQty && row.measureFailQty > 0) || failedMeasurement) {
            ok = row.defectCode ? true : false;
        }
        if (!ok) {
            row.failed = true;
        }
        return !ok;
    }

    //Is the row missing a serial number?
    validateSerialNumberExists(row) {
        let ok = false;
        if (row.serialNumber) {
            ok = true;
        }
        if (!ok) {
            row.failed = true;
        }
        return !ok;
    }

    // check to see if the serial number is on more than one piece
    validateOnePiecePerSerial(row) {
        let ok = true;
        this.siCriteriaDTO.forEach(c => {
            if (row.serialNumber && c.serialNumber && (row.serialNumber === c.serialNumber) && ok && (c.piece != row.piece)) {
                ok = false;
            }
        });
        return !ok;
    }

    //check to see if the piece only has one serial number
    validateOneSerialPerPiece(row) {
        let ok = true;
        this.siCriteriaDTO.forEach(c => {
            if (row.serialNumber && c.serialNumber && (c.piece === row.piece) && ok && (row.serialNumber != c.serialNumber)) {
                ok = false;
            }
        });
        return !ok;
    }

    //check to see if the all of the serial numbers have been used
    validateAllSerialNumbersUsed(): boolean {
        let ok = true;
        let serialFound = false;
        this.serialDisplayList.forEach(serialRow => {
            if (serialRow.serialNum != '') {
                serialFound = false;
                this.siCriteriaDTO.forEach(c => {
                    if (serialRow.serialNum === c.serialNumber) {
                        serialFound = true;
                    }
                });
                ok = ok && serialFound;
            }
        });
        return !ok;
    }

    checkPriorOperationsComplete(rowData) {
        // Check prior operations are complete.  Order is based on the rowOrder field.
        if (rowData.critCode != this.siCriteriaDTO[0].critCode) { //Skip checking if on the first criteria.
            let currCritRow = rowData.rowOrder - 1;
            //get a unique list of criteria, from the first criteria to previous of selected. Can't count each measurement row.
            let critList = [];
            let prevCrit = {};
            for (let i = 0; i < currCritRow; i++) {
                var crit = { "critCode": this.siCriteriaDTO[i].critCode, "critSN": this.siCriteriaDTO[i].critSN, "critType": this.siCriteriaDTO[i].critType };
                var diff = !lodash.isEqual(crit, prevCrit);
                if (diff && rowData.critCode != crit.critCode) { // Don't include the selected criteria.
                    prevCrit = crit;
                    critList.push(this.siCriteriaDTO[i]);
                }
            }

            //Find all incomplete criteria prior to the currently selected criteria. Create a list of incomplete criteria.
            let incompleteCrit = [];
            critList.forEach(row => {
                if (row.prvntIfPriorCritIncmp === 'T' && (row.critType != 'X' && row.critType != 'I')) {
                    if (this.validateOperationStatus(row)) {
                        incompleteCrit.push(row.critCode);
                    } else {
                        let opCode = this.sourceResultsService.getOperationStatusRecordFromCode(row.operationStatus, this.operationStatus);
                        if (opCode && opCode.ipComplete === 'F') {
                            incompleteCrit.push(row.critCode);
                        }
                    }
                }
            });
            if (incompleteCrit.length > 0) {
                this.currentRowIsReadOnly = true;
                this.resultAttachSettings.isViewOnly = true; //TODO: Work around until Attachment bar uses ng-disable.
                this.warningMessage = "Warning. Criteria ".concat(rowData.critCode)
                    .concat(" has other Criteria Code line item(s) which need to be completed first.  Criteria parameters are enabled for Criteria Code(s) ")
                    .concat(incompleteCrit.join(","));
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            }
        }
    }

    cancelChanges () {
        this.siCritGridData = lodash.cloneDeep(this.originalSiCritGridData);
        let dataGrid = this.sourceResultsGridComponent.getGridInstance();
        dataGrid.refresh();
        dataGrid.repaint();
    }

    saveInspection(sync?: any) {
        // TODO: Fix hlog usage - $log.info('saveRecord');
        let row = null;
        let dataGrid = this.sourceResultsGridComponent.getGridInstance();
        
        //this.isSavedOnce = false;
        try {
            //$('#gridContainer').dxDataGrid('instance').saveEditData();
            dataGrid.saveEditData();
            // let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
            let rows = dataGrid.getSelectedRowsData();
            row = rows[0];
        } catch (e) {
            // TODO: Fix hlog usage - $log.error('saveInspection: Error getting current grid row. ', e);
        }

        this.calculateInspectionPassAndNcrQtysFromCriteria(); //recalculate pass/ncr on save. Serials are sometimes added after measurements.

        this.saveInspectionRowRequestDTO.serialNumbers = this.serialList;
        this.saveInspectionRowRequestDTO.qtyAccepted = this.data.qtyAccepted;
        this.saveInspectionRowRequestDTO.qtyMrb = this.data.qtyMrb;

        this.processInspectorRemarks();

        this.saveInspectionRowRequestDTO.isSaving = true;
        const hideLoadPanel = false;
        // TODO: Fix hlog usage - $log.info('saveInspectionRowRequestDTO' + this.saveInspectionRowRequestDTO);
        return this.saveRow(row, hideLoadPanel, sync).then(result => {
            this.saveInspectionRowRequestDTO.isSaving = false;
            this.saveInspectionRowRequestDTO.isInspectorRemarksRevised = "F";
            this.initialInspectorRemarks = this.inspectorRemarks;
            this.saveInspectionRowRequestDTO.isInspectorRemarksAttachmentRevised = "F";
            this.originalSiCritGridData = lodash.cloneDeep(this.siCritGridData);
            return result;
        });
    }

    saveRow(rowData?: any, hideLoadPanel?: boolean, sync?: any) {
        // TODO: Fix hlog usage - $log.info('saveRow');

        if (rowData) {
            var saveChecks = {
                "isNewCriteriaRow":             false,
                "isNewMeasurement":             false,
                "isTextRevised":                false,
                "isBlankInstRevised":           false,
                "isSuppressedCriteriaClearing": false
            };
            if (!rowData.isNewCriteriaRow) {
                rowData.isNewCriteriaRow = false;
            }
            if (!rowData.isNewMeasurement) {
                rowData.isNewMeasurement = false;
            }
            if (!rowData.isTextRevised) {
                rowData.isTextRevised = false;
            }
            if (!rowData.isBlankInstRevised) {
                rowData.isBlankInstRevised = false;
            }
            if (!rowData.isSuppressedCriteriaClearing) {
                rowData.isSuppressedCriteriaClearing = false;
            }

            this.processResultsRemarks(rowData);
            this.saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

            this.saveInspectionRowRequestDTO.riCrit.push(rowData);
        }
        // TODO: Fix hlog usage - $log.info('this.saveInspectionRowRequestDTO', this.saveInspectionRowRequestDTO);

        this.isRowUpdated = false;
        this.setCanSave(false);
        this.setCanCancel(false);
        return firstValueFrom(this.sourceResultsService.saveInspection(this.saveInspectionRowRequestDTO, hideLoadPanel, sync)).then((result: any) => {
            this.updateDmWhereUsedList();
            this.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
            if (rowData) {
                if (lodash.isArray(result.riCrit)) {
                    lodash.merge(rowData, result.riCrit[result.riCrit.length - 1]); 
                }
                lodash.merge(rowData, saveChecks); //Reset criteria save state.
                rowData.isSuppressedCriteriaClearing = false;
            }
            this.calculateInspectionPassAndNcrQtysFromCriteria(); //recalculate pass/ncr on save. Serials are sometimes added after measurements.

            //Empty SI criteria array only if is saved successfully in database
            this.saveInspectionRowRequestDTO.riCrit = []; //DO we need the array?
            this.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
            return result;
        });
    }
    processResultsRemarks(rowData) {
        if (this.initialRemarks != this.resultRemarks) {
            rowData.isTextRevised = true;
            rowData.result = this.resultRemarks;
            //set text to all other criteria lines?  Work around for master/detail issue.
            var critList = this.siCriteriaDTO.filter(c => {
                return (c.critCode === rowData.critCode) && (c.critSN === rowData.critSN) && (c.critType === rowData.critType);
            });
            critList.forEach(e => {
                e.result = this.resultRemarks;
            });
        }
    }

    processInspectorRemarks() {
        if (this.initialInspectorRemarks != this.inspectorRemarks) {
            this.saveInspectionRowRequestDTO.isInspectorRemarksRevised = "T";
            this.saveInspectionRowRequestDTO.inspectorRemarks = this.inspectorRemarks;
        }
    }

    NavBack() {
        // TODO: Fix hlog usage - $log.info("NavBack. to:" + this.fromState);

        //this.domain.clearSIdata(); //Clear domain data when navigating back to caller.

        // if (!this.fromState || this.fromState === 'app.ipinspection.ipinspectionlist') {
        //     this.router.navigate(['/app/ipinspection/ipinspectionlist'], { queryParams: { data: this.entryStateParameters } });
        // } else {
        //     this.router.navigate([this.fromState]);
        // }
    }

    WarnAndNavToList() { //If no criteria on file, only naivgate the user back to IP List if there were other inspections.
        // TODO: Fix hlog usage - $log.info("WarnAndNavToList");
       
        if (!this.entryStateParameters.autoNavigated) {
            setTimeout(() => { //Cannot hide a modal and navigate in the same javascript event.
                this.NavBack();
            }, 250);
        }
    }

    isCriteriaSerialAutoPop(row) { // Determine if serial was auto populated.
        return (this.isSerialized && this.data.riSetup.requireSerialMeasurements === 'T')
            && (this.serialList.length == 1 || (this.serialList.length > 1 && row.sampleSize == this.data.lotQty)); //Mark row to grey serial and piece cells.
    }

    changeRow(rowData: any) {
        // TODO: Fix hlog usage - $log.info('changeRow');
        let dataGrid = this.sourceResultsGridComponent.getGridInstance();
        dataGrid.saveEditData();
        this.currentRowIsReadOnly = false;
        this.suppressCriteria = false;
        this.resultAttachSettings.isViewOnly = this.recordIsViewOnly; //TODO: Work around until Attachment bar uses ng-disable.

        if (lodash.isObject(rowData)) {
            //Check skill Level. Need to check on every row change because of the Results Remarks textarea.
            if (!this.recordIsViewOnly) { //Don't do validations on a closed SI or a locked SI.
                if ((rowData as any).skillLevel) {
                    if ((rowData as any).skillLevel != "") {
                        var hasSkill = this.data.gSkillsToEmpList.some(skill => {
                            return skill.skillLevel === (rowData as any).skillLevel;
                        });
                        if (!hasSkill) {
                            this.currentRowIsReadOnly = true;
                            this.resultAttachSettings.isViewOnly = true; //TODO: Work around until Attachment bar uses ng-disable.
                            this.warningMessage = "You have not been assigned the required Skill Level (".concat((rowData as any).skillLevel).concat(") or the required Skill Level has expired.");
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                            //e.cancel = true;
                        }
                    }
                }
                this.checkPriorOperationsComplete(rowData);
                if (!this.allowCriteriaValidationFromOperationStatus((rowData as any).operationStatus)) {
                    this.resultAttachSettings.isViewOnly = true; //TODO: Work around until Attachment bar uses ng-disable.
                    this.suppressCriteria = true;
                }
            }

            let userOnDifferentCriteria = this.getUserOnDifferentCriteria(rowData);

            // if(userOnDifferentCriteria)){
            //    if(rowData)
            // }

            if (this.changedRow != null && this.isRowUpdated) {
                this.saveRow(this.changedRow, true);
            }

            this.changedRow = rowData;

            if (userOnDifferentCriteria) {
                this.instructionAttachSettings.attachmentGrp = (rowData as any).attachmentGrp ? (rowData as any).attachmentGrp : 0;
                this.resultAttachSettings.attachmentGrp = (rowData as any).resultAttachmentGrp ? (rowData as any).resultAttachmentGrp : 0;
                var attachmentGrpViewable = (rowData as any).attachmentGrpViewable ? (rowData as any).attachmentGrpViewable : 0;

                if (attachmentGrpViewable > 0) {
                    var attachRequest = {
                        "moduleType":    "RI",
                        "businessUnit":  (rowData as any).originatingBusinessUnit,
                        "attachmentGrp": attachmentGrpViewable,
                        "atSn":          0,
                        "atRev":         0,
                        "rStatus":       "A"
                    };

                    this.sourceResultsService.getAdhocAttachment(attachRequest).subscribe(data => {
                        //$log.info(angular.toJson(repsonse));
                        this.inpsectionImage = data.attachment;
                    });
                } else {
                    this.inpsectionImage = TRANSPARENT_IMAGE;
                }
                let mtsn = 0;
                if ((rowData as any).critType === "X") {
                    mtsn = (rowData as any).blankInstructionsMTSN;
                } else {
                    mtsn = (rowData as any).instructionsMTSN;
                }
               
                let instructionParams = {
                    "moduleType":   "RI",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": (rowData as any).originatingBusinessUnit
                };

                if (instructionParams.mtsn != null) {
                    this.sourceResultsService.getInstructionMemo(instructionParams)
                        .subscribe(data => {
                            //$log.info(angular.toJson(data));
                            let htmlMemo;
                            if (!(data.text == null)) {
                                htmlMemo = this.stripMetaTitleTag(data.text);
                                this.instructions = htmlMemo;
                            } else {
                                this.instructions = "";
                                htmlMemo = "";
                            }

                            // $("#instructionsMemo").html(htmlMemo);
                        });
                } else {
                    this.instructions = '';
                }
                this.resultRemarks = (rowData as any).result;
                this.initialRemarks = this.resultRemarks;
                if ((rowData as any).toolNumbersRequired === "T") {
                    this.isRecordToolsHidden = false;
                } else {
                    this.isRecordToolsHidden = true;
                }
            }
        } else {
            this.instructions = '';
        }
    }

    getUserOnDifferentCriteria(row) {
        //Object.is() did not work in testing.
        var crit = { "critCode": row.critCode, "critSN": row.critSN, "critType": row.critType };
        var diff = !lodash.isEqual(crit, this.currentCriteria);
        if (diff) {
            this.currentCriteria = crit;
        }
        return diff;
    }

    isMeasurementPass(measure, specMin, specMax, toleranceType) {
        let measurementPass = true;
        if (toleranceType == null) {
            toleranceType = "T";
        } //Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
        switch (toleranceType.toUpperCase()) {
            case "B":
            case "U":
            case "M":
                measurementPass = ((specMin <= measure) && (measure <= specMax));
                break;
            case "N": //Min only
                measurementPass = (measure >= specMin);
                break;
            case "X": //Max only
                measurementPass = (measure <= specMax);
                break;
            case "T":
            case "D":
                measurementPass = true;
                break;
            default:
                // TODO: Fix hlog usage - $log.warn("Unknown Tolernace type when evaluating new measurement.");
        }
        return measurementPass;
    }

    resultsRemarksChanged() {
        this.valueChanged();
    }

    RowUpdating(e) {
        this.valueChanged();
        let newAttribute = false;
        this.warningMessage = "";
        let showMessageDialog = false;
        let keepUserOnRow = false;
        let allowUserToContinue = false;

        //remember the user set the operation status if multi row criteria.
        let measurementRows = 0;
        let numMeasurementsTaken = 0;
        this.siCriteriaDTO.forEach(c => {
            if ((c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType)) {
                measurementRows++;
                if ((c.measurementType === 'A' && (c.attribute || e.newData.attribute)) || (c.measurementType === 'V' && (lodash.isNumber(c.measure) || lodash.isNumber(e.newData.measure)))) {
                    numMeasurementsTaken++;
                }
            }
        });
        let isMultiRow = measurementRows > 1;
        let noMeasurementsRecorded = numMeasurementsTaken === 0;
        if (isMultiRow && noMeasurementsRecorded && e.newData.operationStatus) {
            e.newData.userSelectedOperationStatusOnMultiRow = true; //For multi row with no measurements, the user can enter in a criteria status.
        } else {
            if (isMultiRow && e.key.userSelectedOperationStatusOnMultiRow && !e.newData.operationStatus) {
                e.newData.userSelectedOperationStatusOnMultiRow = false;
            }
        }

        if (!lodash.isUndefined(e.newData.attribute)) {
            newAttribute = true;
            if (e.newData.attribute.toUpperCase() === 'PASS') {
                //Clear defect code if going from FAIL to PASS and there is only one row with a measurement
                if (e.oldData.attribute && e.oldData.attribute.toUpperCase() === "FAIL") {
                    let critList = this.siCriteriaDTO.filter(c => {
                        return (c.attribute) && (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType);
                    });
                    if (critList.length == 1) {
                        e.newData.defectCode = "";
                    }
                }
                if (!this.isSerialized && e.key.preloadQtyType === '1') {
                    e.key.measurePassQty = e.key.sampleSize;
                    e.key.measurePassQty = 1;
                    if (this.data.riSetup) {
                        if (!e.key.operationStatus) {
                            e.newData.operationStatus = this.data.riSetup.dfltCritStatus || "";
                        }
                    }
                } else {
                    e.key.measurePassQty = 1;
                }
                e.key.measureFailQty = 0;
            }
            if (e.newData.attribute.toUpperCase() === 'FAIL') {
                e.key.measurePassQty = 0;
                if (!this.isSerialized && e.key.preloadQtyType === '1') {
                    e.key.measureFailQty = e.key.measureFailQty == 0 ? e.key.sampleSize : e.key.measureFailQty;
                    e.key.measureFailQty = 1;
                    if (this.data.riSetup) {
                        if (!e.key.operationStatus) {
                            e.newData.operationStatus = this.data.riSetup.dfltCritStatus || "";
                        }
                    }
                } else {
                    e.key.measureFailQty = 1;
                }
            }
            if (e.newData.attribute === "") {
                e.key.measurePassQty = 0;
                e.key.measureFailQty = 0;
                this.resetOperationStatusAndDefectCode(e);
            }
            if (!this.isSerialized && e.key.preloadQtyType === '1') {
                e.key.passQty = e.key.measurePassQty;
                e.key.failQty = e.key.measureFailQty;
            }
        }
        let newMeasure = false;
        if (!lodash.isUndefined(e.newData.measure)) {
            newMeasure = true;
            if (e.newData.measure == null || e.newData.measure === "" || isNaN(e.newData.measure)) {
                e.key.measurePassQty = 0;
                e.key.measureFailQty = 0;
                this.resetOperationStatusAndDefectCode(e);
                if (isNaN(e.newData.measure)) { //Clear the NaN from the measurement.
                    e.newData.measure = "";
                }
            } else {
                let measurementPass = this.isMeasurementPass(e.newData.measure, e.key.specMin, e.key.specMax, e.key.toleranceType);
                //Clear defect code if going from FAIL to PASS and there is only one row with a measurement
                if (!this.isMeasurementPass(e.oldData.measure, e.key.specMin, e.key.specMax, e.key.toleranceType)) {
                    let critList = this.siCriteriaDTO.filter(c => {
                        return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType)
                            && (c.measureFailQty > 0);
                    });
                    if (critList.length == 1) {
                        e.newData.defectCode = "";
                    }
                }
                if (!this.isSerialized && e.key.preloadQtyType === '1') { //Nonserialized variable/attribute preloadQtyType 1 criteria special case.
                    if (measurementPass) {
                        e.key.measurePassQty = e.key.sampleSize;
                        e.key.measureFailQty = 0;
                        if (this.data.riSetup) {
                            if (!e.key.operationStatus) {
                                e.newData.operationStatus = this.data.riSetup.dfltCritStatus || "";
                            }
                        }
                    } else { //failed.
                        e.key.measurePassQty = 0;
                        e.key.measureFailQty = e.key.measureFailQty == 0 ? e.key.sampleSize : e.key.measureFailQty;
                        if (this.data.riSetup) {
                            if (!e.key.operationStatus) {
                                e.newData.operationStatus = this.data.riSetup.dfltCritStatus || "";
                            }
                        }
                    }
                } else {
                    e.key.measurePassQty = measurementPass ? 1 : 0;
                    e.key.measureFailQty = measurementPass ? 0 : 1;
                }
            }
            if (!this.isSerialized && e.key.preloadQtyType === '1') {
                e.key.passQty = e.key.measurePassQty;
                e.key.failQty = e.key.measureFailQty;
            }
        }

        // If pass or fail updated and non-serilzed preloadqtytype 1 then set qtys directly.
        if (!this.isSerialized && e.key.preloadQtyType === '1') {
            if (!lodash.isUndefined(e.newData.measurePassQty)) {
                e.key.measurePassQty = e.newData.measurePassQty;
                e.key.passQty = e.newData.measurePassQty;
                e.newData.passQty = e.newData.measurePassQty;
            }
            if (!lodash.isUndefined(e.newData.measureFailQty)) {
                e.key.measureFailQty = e.newData.measureFailQty;
                e.key.failQty = e.newData.measureFailQty;
                e.newData.failQty = e.newData.measureFailQty;
            }
        }
        //JS Bug?  this doesn't work when one is undefined, which is all cases: if((e.newData.measure) || (e.newData.attribute)){
        if ((newAttribute || newMeasure) && (this.isSerialized || e.key.preloadQtyType != '1')) {
            //     //For attribute and variable criteria with multiple measurement rows. (Preload <> 1)
            //     //Sum pass and fail qtys for the criteria variable measurements.
            //     //Get all rows for this criteria.
            let critList = this.siCriteriaDTO.filter(c => {
                return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType);
            });
            //     //Make sure this list is sorted by piece. (else use lodash.KeyBy to get groups of pieces?)
            critList.sort((a, b) => {
                const ap = a.piece || "";
                const bp = b.piece || "";
                if (ap.toUpperCase() > bp.toUpperCase()) {
                    return 1;
                }
                if (ap.toUpperCase() < bp.toUpperCase()) {
                    return -1;
                }
                return 0;
            });
            let currentPiece = "";
            let fail = 0;
            let pass = 0;
            critList.forEach((row) => {
                if (row.piece != currentPiece) { //If we are on a new piece  or the last one.
                    //             //Get all measurements for this piece
                    let pieceCritList = critList.filter(c => {
                        return c.piece === row.piece;
                    });
                    //             //are all the measurements recorded for this piece?
                    const allMeasurementsTaken = pieceCritList.every(r => {
                        if (row.measurementType === 'V') {
                            if (r.numResultSn === e.key.numResultSn) {
                                return lodash.isNumber(e.newData.measure); //the row that was just updated.
                            } else {
                                return lodash.isNumber(r.measure);
                            }
                        } else {
                            if (r.numResultSn === e.key.numResultSn) {
                                return e.newData.attribute != "";
                            } else {
                                return lodash.isString(r.attribute) && r.attribute != "";
                            }
                        }
                    });

                    if (allMeasurementsTaken) {
                        let qty = 1;
                    
                        let failedPiece = pieceCritList.some(r => r.measureFailQty > 0);
                        if (failedPiece) { //If just one measurement failed, then the part is bad.
                            fail += qty; //increment fail qty.
                            if (this.data.riSetup) {
                                if (!e.key.operationStatus && !e.newData.operationStatus) {
                                    e.newData.operationStatus = this.data.riSetup.dfltCritStatus || "";
                                }
                            }
                        } else {
                            pass += qty; //It doesn't matter how many measurements passed, all count as one passed for the piece.
                        }
                    }
                    currentPiece = row.piece;
                }
            });
            e.key.passQty = pass;
            e.key.failQty = fail;
            //     //Update all criteria's rows with these values.
            critList.forEach(row => {
                row.passQty = e.key.passQty;
                row.failQty = e.key.failQty;
            });
            //     //if all measurement taken and status (operationCode) is not set then set all these criteria rows to the this.data.riSetup.dfltCritStatus value.
            const allMeasurementsTaken = critList.every(r => {
                if (r.measurementType === 'V') {
                    if (r.numResultSn === e.key.numResultSn) {
                        return lodash.isNumber(e.newData.measure); //the row that was just updated.
                    } else {
                        return lodash.isNumber(r.measure);
                    }
                } else {
                    if (r.numResultSn === e.key.numResultSn) {
                        return e.newData.attribute != "";
                    } else {
                        return lodash.isString(r.attribute) && r.attribute != "";
                    }
                }
            });
            if (allMeasurementsTaken) {
                if (!e.key.operationStatus && !e.newData.operationStatus && e.key.failQty == 0) {
                    e.newData.operationStatus = this.data.riSetup.dfltCritStatus || "";
                }
            }
        }
        //IF Operation status or Defect Code was changed, then update all of this criteria's rows.
        if (!lodash.isUndefined(e.newData.operationStatus) || !lodash.isUndefined(e.newData.defectCode)) {
            let critList = this.siCriteriaDTO.filter(c => {
                return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType);
            });
            if (!lodash.isUndefined(e.newData.operationStatus)) {
                let suppressCriteria = this.sourceResultsService.IsSuppressCriteriaMeasureIp(e.newData.operationStatus, this.operationStatus);

                //TODO update when tools required
                // if (!suppressCriteria) {
                //     // && !this.sourceResultsService.validateNumberOfToolsForCriteria(e.key, this.siToolUsageData, this.data.siSetup)
                //     if (!e.oldData.operationStatus && (e.newData.operationStatus.length > 0)) {
                //         this.StopNav = true;
                //         this.valueChanged();
                //         switch (this.data.siSetup.toolNumbersEntered.toUpperCase()) {
                //             case "P":
                //                 e.newData.operationStatus = "";
                //                 this.warningMessage = this.warningMessage.concat("This criteria does not have the required minimum number of tools recorded (".concat(e.key.minimumNumberToolsRequired).concat(").  Please record tools before continuing.  \n"));
                //                 showMessageDialog = true;
                //                 keepUserOnRow = true;
                //                 allowUserToContinue = false;
                //                 break;
                //             case "M":
                //                 this.warningMessage = this.warningMessage.concat("Warning: This criteria does not have the required minimum number of tools recorded (".concat(e.key.minimumNumberToolsRequired).concat(").  Press OK to continue.  \n"));
                //                 showMessageDialog = true;
                //                 allowUserToContinue = true;
                //                 break;
                //             default:
                //                 $log.warn("invalid siSetup.toolNumbersEntered value, displaing number of tools validation on RowUpdating() for new operationStatus.");
                //         }
                //     }
                // }

                let suppressCriteriaValidation = !this.allowCriteriaValidationFromOperationStatus(e.newData.operationStatus); //JPC 5/2/16 32409
                let oldStatusDidSuppress = !lodash.isUndefined(e.oldData.operationStatus) && !this.allowCriteriaValidationFromOperationStatus(e.oldData.operationStatus); //JPC 5/2/16 ID#32575
                let qty = 1;
                let totalPassQty = 1;
                if (!this.isSerialized && e.key.preloadQtyType === '1') {
                    qty = e.key.sampleSize;
                    totalPassQty = qty;
                } else {
                    //"The pass qty should equal the value of each row for a crit code. 3 rows, 3 serial numbers, = a pass qty of 3. Cannot guarantee that the sample size is correct but the qty should account for the rows for a bad setup where sample qty = 5 but only a 3 piece serialized, we can only pass  what we have which is 3. fix criteria or add 2 more pieces to work order"
                    totalPassQty = critList.length;
                }

                //                 //Clear newly added values
                if (suppressCriteriaValidation) {
                    if (e.newData.measure) {
                        e.newData.measure = "";
                    }
                    if (e.newData.attribute) {
                        e.newData.attribute = "";
                    }
                }

                critList.forEach(row => {
                    row.operationStatus = e.newData.operationStatus;

                    if (suppressCriteriaValidation) { //Clear row data for this kind of operation status.
                        //                         //Do not clear serials or piece.  This breaks 32414
                        // //                        row.serialNumber = "";
                        // //                        row.piece = "";
                        row.attribute = "";
                        row.measure = null;
                        row.defectCode = "";
                        row.result = "";
                        row.failQty = 0;
                        row.passQty = totalPassQty;
                        row.measureFailQty = 0;
                        row.measurePassQty = qty;
                        this.resultRemarks = "";
                        this.resultsRemarksChanged();
                        row.isSuppressedCriteriaClearing = true; //Tell the server to loop through each measurement line for this criteria and update the values.
                    } else {
                        if (oldStatusDidSuppress) { //only reset the values if previous operation suppressed.
                            //we are not clearing serials, no need to re-set them.
                            //                            if (this.serialList && this.serialList.length === 1) {
                            //                                if (this.data.riSetup.requireSerialMeasurements === 'T') {
                            //                                    row.serialNumber = this.serialList[0].serialNum;
                            //                                }
                            //                                row.piece = "001";
                            //                            }
                            row.passQty = 0;
                            row.measurePassQty = 0;
                        }
                    }
                });
            }
            if (!lodash.isUndefined(e.newData.defectCode)) {
                critList.forEach(row => {
                    row.defectCode = e.newData.defectCode;
                });
            }
        }
        //         //After Edit validations:
        if (this.allowCriteriaValidationFromOperationStatus(e.newData.operationStatus)) {
            //             //Validate user has entered in a Defect Code.
            var currentDefectCode = e.newData.defectCode ? e.newData.defectCode : e.oldData.defectCode ? e.oldData.defectCode : "";
            if (e.key.measureFailQty > 0 && currentDefectCode.length == 0) {
                //Set StopNav to true so we don't try to navigate off the screen while a modal message is displayed
                this.StopNav = true;
                this.valueChanged();
                this.warningMessage = this.warningMessage.concat("A Defect Code is required for this Criteria.  \n");
                showMessageDialog = true;
                allowUserToContinue = false;
            }
        }
        if (showMessageDialog) {
            if (keepUserOnRow) {
                setTimeout(() => { //This allows the first change row to finish before changing rows again.
                    // $("#gridContainer").dxDataGrid('instance').selectRows(e.key, false);
                    // gridSelectRows(this.sourceResultsGridContainer, e.key, false);
                    this.sourceResultsGridComponent.getGridInstance().selectRows([e.key], false)
                }, 100);
            }
            this.criteriaErrorModalAllowsUserToContinue = allowUserToContinue;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

        }
        // TODO: Fix hlog usage - $log.info("Changed Row data", e.key);
        this.changedRow = e.key; //Since the key is the entire row.
    }

    resetOperationStatusAndDefectCode(e) {
        //If there are multiple pieces for the criteria code, then don't clear these values.
        //  Else if this is the last measurement populated row of a criteria code then clear the operation and defect.
        let critList = this.siCriteriaDTO.filter(c => {
            return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType)
                && ((c.measurementType === 'A' && c.attribute) || (c.measurementType === 'V' && lodash.isNumber(c.measure)));
        });
        if ((!this.isSerialized && e.key.preloadQtyType === '1') || (critList.length == 1)) {
            e.newData.operationStatus = "";
            e.newData.defectCode = "";
        }
    }

    setCriteriaFilterByIncomplete(doFilter) {
        let dataGrid = this.sourceResultsGridComponent.getGridInstance();
        if (doFilter === true) {
            this.validateCriteria();
            dataGrid.filter([ "failed", "=", true ]);
            setTimeout(() => {
                dataGrid.selectRowsByIndexes([0]);
            }, 0);
        } else {
        
            dataGrid.clearFilter();
        }
    }

    validateCriteria() {
        this.siCriteriaDTO.forEach(row => {
            row.failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                if (this.isSerialized && this.data.riSetup.requireSerialMeasurements === 'T' && this.validateSerialNumberExists(row)) {
                    row.failed = true;
                } else {
                    if ((this.validateMeasureRecorded(row) || this.validateOperationStatus(row))) {
                        row.failed = true;
                    } else {
                        if (this.validatePassFail(row)) {
                            row.failed = true;
                        } else {
                            if (this.validatePassFailForLotQty(row)) {
                                row.failed = true;
                            } else {
                                if (this.validateMeasurementFailQty(row)) {
                                    row.failed = true;
                                } else {
                                    if (this.validateDefectCode(row)) {
                                        row.failed = true;
                                    } else {
                                        if (this.isSerialized && this.validateOneSerialPerPiece(row)) {
                                            row.failed = true;
                                        } else {
                                            if (this.isSerialized && this.validateOnePiecePerSerial(row)) {
                                                row.failed = true;
                                            } else {

                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
    }

    calculateInspectionPassAndNcrQtysFromCriteria() {
        //Update inspection qtys.  Organize criteria by serial number
        let critList = [];
        let qtyAcc = 0;
        let qtyMrb = 0;
        // TODO: Fix hlog usage - $log.info("Count pass/fail");
        if (this.isSerialized) {
            // TODO: Fix hlog usage - $log.info(this.serialList);
            this.serialList.forEach(serial => {
                critList = this.siCriteriaDTO.filter(c => {
                    return (c.serialNumber === serial.serialNum);
                });
                if (critList.length > 0) {
                    //added check for riNcsn and mrpStatus.  If we have already completed an NC with an
                    //Accepted status, we don't want to set the NCR qty back unless there are additional fails without an Accepted NC
                    const oneFailed = critList.some(r => r.measureFailQty > 0 && !(r.riNcsn > 0 && serial.mrpStatus == "A"));
                    if (oneFailed) {
                        qtyMrb += 1;
                        serial.mrpStatus = "N";
                    } else {
                        //added check for mrpStatus.  If we have already accepted the serial, keep it accepted (don't set it back to Open)
                        const allPassed = critList.every(r => r.measurePassQty > 0 || serial.mrpStatus == "A");
                        if (allPassed) {
                            qtyAcc += 1;
                            serial.mrpStatus = "A";
                        } else { //If not allPassed then we have to reset the mprStatus to Open
                            serial.mrpStatus = "O";
                        }
                    }
                }
            });
        } else { // Non serialized qtys are all pass or entered by user on NC generation.
            //NON serialized
            //when we complete a non-serialized inspection, our qtys are getting overwritten with
            //zero since we call this calculation on save.  We need to set the quantities for non-serialized inspections
            //to what we have already set in the completion.

            if (this.saveInspectionRowRequestDTO.isCompleting) {
                qtyAcc = this.saveInspectionRowRequestDTO.qtyAccepted;
                qtyMrb = this.saveInspectionRowRequestDTO.qtyMrb;
            }
        }
        this.data.qtyAccepted = qtyAcc;
        this.data.qtyMrb = qtyMrb;
        this.domain.addSiData(this.data);
    }

    createTimeStamp() {
        // TODO: Fix hlog usage - $log.info('createTimeStamp()');
        let currentTime = moment().format("MMM DD, YYYY") + " at " + moment().format("h:mm:ss A");

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        var input = this.resultsMemoHtmlEditor.instance.getQuillInstance();

        if (input == undefined) {
            return;
        }
        var scrollPos = input.scrollTop;
        var pos = 0; // holds current cursor position
        var browser = ((input.selectionStart || input.selectionStart == "0") ?
            "ff" : ((document as any).selection ? "ie" : false));
        if (browser == "ie") { // pre IE9
            input.focus();
            let range = (document as any).selection.createRange();
            range.moveStart("character", -this.resultRemarks.length); // need to think about input.value
            pos = range.text.length;
        } else {
            pos = input.selectionStart;
        }

        // if the text in this.resultRemarks does not have a line break
        // at the end, put one there.
        let remarks = this.resultRemarks;
        if (remarks && remarks.indexOf('\n') < remarks.length - 1) {
            remarks = remarks + '\n';
            if (pos != 0) {
                pos++; // add 1 to the cursor position for the line break
            }
        }
        var front = remarks ? remarks.substring(0, pos) : ''; // text before the cursor (plus \n)
        var back = remarks ? remarks.substring(pos, remarks.length) : ''; // text after the cursor
        this.resultRemarks = front + timeStamp + "\n" + back; // new text with time stamp

        pos = pos + timeStamp.length;
        if (browser == "ie") { // pre IE9
            input.focus();
            let range = (document as any).selection.createRange();
            range.moveStart("character", -this.resultRemarks.length);
            range.moveStart("character", pos);
            range.moveEnd("character", 0);
            range.select();
        } else {
            // put cursor at next position after time stamp
            input.selectionStart = pos + 1;
            input.selectionEnd = pos + 1;
            input.focus();
        }
        input.scrollTop = scrollPos;
       
        this.resultRemarks = this.resultRemarks || '';
    }

    listGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component

        gridConfig.columns = this.sourceResultsService.getResultGridColumns(this.lang(), this.domain.getResultData().siCriteriaDTO, this.domain.getResultData().gOperationStatusList);
        gridConfig.editing = {
            "mode":         'cell',
            "allowUpdating": this.gridCanEdit
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.rowAlternationEnabled = true;

        // gridConfig.allowColumnResizing = true
        // gridConfig.allowColumnReordering = true
        // gridConfig.columnAutoWidth = true
       
        // gridConfig.editing = {
        //     mode: 'batch'
        // } to do
        gridConfig.paging = {
            pageSize: 5
        }
        gridConfig.pager = {
            visible: true
        }
       
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            // e.component.element().find(".dx-datagrid-header-panel").hide();

            //e.component.pageSize(5);
            var pageIndex = e.component.pageIndex() + 1;
            var pageSize = e.component.pageSize();
            var selectedRowKeys = e.component.getSelectedRowKeys();
            if (selectedRowKeys == undefined || selectedRowKeys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                selectedRowKeys = this.sourceResultsGridComponent.getGridInstance().getSelectedRowKeys();
                this.changeRow(selectedRowKeys[0]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (e.currentSelectedRowKeys.length > 0) {
                this.changeRow(e.currentSelectedRowKeys[0]);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            columns.forEach((col, index) => {
                if (col.dataField === 'defectCode') {
                    col.lookup = {
                        "dataSource": this.defectCodes,
                        "valueExpr":   'defectCode',
                        "displayExpr": 'defectCode'
                    };
                }
            
                if (col.dataField === 'attribute') {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'PASS', "value": 'PASS' },
                            { "key": 'FAIL', "value": 'FAIL' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if (col.dataField === 'operationStatus') {
                    col.lookup = {
                        "dataSource": (options) => {
                            var dataSourceConfiguration = {
                                "store": this.operationStatus
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'statusCode',
                        "displayExpr": 'statusCode'
                    };
                }
                // // Find the column in the list of columns (state) returned from
                // // the most recent saved state (for this user).
                if (this.gridLayout && this.gridLayout.columns) {
                    let matchingCol = this.gridLayout.columns.find(item => item.dataField == col.dataField);
                    if (matchingCol) {
                        //Override the visibleIndex and width to the user's settings
                        col.visibleIndex = matchingCol.visibleIndex;
                        col.width = matchingCol.width || col.width;
                        col.sortIndex = matchingCol.sortIndex || col.sortIndex;
                        col.sortOrder = matchingCol.sortOrder || col.sortOrder;
                    }
                }
            });
        };
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            e.cancel = false;
            this.sourceResultsGridComponent.getGridInstance().selectRows([e.key], false);
        
            let rowData = e.data;
            if (rowData.skillLevel) {
                if (rowData.skillLevel != "") {
                    var hasSkill = this.employeeSkills.some(skill => {
                        return skill.skillLevel === rowData.skillLevel;
                    });
                    if (!hasSkill) {
                        this.warningMessage = "You have not been assigned the required Skill Level (".concat(rowData.skillLevel).concat(") or the required Skill Level has expired.");
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                        e.cancel = true;
                    }
                }
            }

            let osCode = this.sourceResultsService.getOperationStatusRecordFromCode(e.key.operationStatus, this.operationStatus);
            let osCodeIpComplete = false;
            if (osCode) {
                osCodeIpComplete = (osCode.ipComplete === 'T') || false;
            }
            if (osCodeIpComplete && this.domain.isSiClosed() && this.data.riPwadmin.allowEditClsInspCrit.toUpperCase() == "F") {
                e.cancel = true;
                this.currentRowIsReadOnly = true;
                this.resultAttachSettings.isViewOnly = true; //TODO: Work around until Attachment bar uses ng-disable.
                // TODO: Fix hlog usage - $log.info('You do not have the security authorization to edit inspection lines with a Criteria Status considered Complete');
                this.warningMessage = 'You do not have the security authorization to edit inspection lines with a Criteria Status considered Complete. Please contact your System Administrator.';
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            } else {
                if (this.currentRowIsReadOnly) {
                    var crit = { "critCode": e.key.critCode, "critSN": e.key.critSN, "critType": e.key.critType };
                    var diff = !lodash.isEqual(crit, this.currentCriteria);
                    if (!diff) {
                        e.cancel = true;
                    }
                } else {
                    //Read only cells.
                    if (this.allowCriteriaValidationFromOperationStatus(e.data.operationStatus)) {
                        if (e.column.dataField === 'attribute') {
                            if (e.data.measurementType === 'V') {
                                e.cancel = true;
                            }
                        }
                        if (e.column.dataField === 'measure') {
                            if (e.data.measurementType === 'A') {
                                e.cancel = true;
                            }
                        }
                        if ((e.column.dataField === 'measurePassQty') || (e.column.dataField === 'measureFailQty')) { //pass/fail only editable on non-serialized preload type 1.
                            if (this.isSerialized || e.data.preloadQtyType != "1") {
                                e.cancel = true;
                            }
                        }
                        if (e.column.dataField === 'serialNumber' || e.column.dataField === 'piece') {
                            if (this.isSerialized && e.data.sampleSize == this.data.lotQty) {
                                e.cancel = true;
                            }
                        }
                        if (e.column.dataField === 'operationStatus') {//Don't allow edit if the measurement was not taken.
                            //Only allow editing for a set of conditions with sing/multi row and measurements suppression.
                            let measurementRows = 0;
                            let numMeasurementsTaken = 0;
                            this.siCriteriaDTO.forEach(c => { //Count the rows for this criteria code and how many have measurements recorded.
                                if ((c.critCode === e.data.critCode) && (c.critSN === e.data.critSN) && (c.critType === e.data.critType)) {
                                    measurementRows++;
                                    if ((c.measurementType === 'A' && c.attribute) || (c.measurementType === 'V' && lodash.isNumber(c.measure))) {
                                        numMeasurementsTaken++;
                                    }
                                }
                            });
                            let isMultiRow = measurementRows > 1; //True if there are multiple rows for this criteria.
                            let isMeasurementsRecorded = numMeasurementsTaken > 0; //true if there are any measurements for this Criteria Code.
                            let noMeasurementTaken = !((e.data.measurementType === 'A' && e.data.attribute) || (e.data.measurementType === 'V' && lodash.isNumber(e.data.measure))); //true if this row has a measurement
                            let doNotAllowOperationStatusEdit = isMultiRow && (isMeasurementsRecorded && noMeasurementTaken); //Don't allow editing of operation status if multi row some some measurements but this row doesn't have any.
                            if (doNotAllowOperationStatusEdit) {
                                e.cancel = true;
                            }
                        }

                        if (e.column.dataField === 'defectCode') {//Don't allow edit if the row is not a fail.
                            if (e.data.measurementType === 'V') {
                                //$("#gridContainer").dxDataGrid('instance').closeEditCell();  //Commit any entered measurement.
                                this.sourceResultsGridComponent.getGridInstance().closeEditCell();
                            }
                            if (((e.data.measurementType === 'A' && e.data.attribute != "FAIL") ||
                                (e.data.measurementType === 'V' && (!lodash.isNumber(e.data.measure) || this.isMeasurementPass(e.data.measure, e.data.specMin, e.data.specMax, e.data.toleranceType))))) {
                                e.cancel = true;
                            }
                        }
                    } else {//this is a measurement suppressed criteria, only can edit operationStatus.
                        e.cancel = e.column.dataField != 'operationStatus';
                    }
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };
        gridConfig.onRowUpdated = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
            if (!lodash.isUndefined(e.data.serialNumber) || !lodash.isUndefined(e.data.attribute) || !lodash.isUndefined(e.data.measure) || !lodash.isUndefined(e.data.piece)) {
                this.calculateInspectionPassAndNcrQtysFromCriteria();
            }
        };
        gridConfig.onRowUpdating = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdating', e);
            this.RowUpdating(e);
        };
        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            //JPC 3/1/16 ID#31950 Add defect description tool tip to defect code dropdown.
            if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
                e.editorOptions.itemTemplate = (itemData, itemIndex, itemElement) => {
                    $('<div>')
                        .appendTo(itemElement)
                        .text(itemData.defectCode)
                        .attr('title', itemData.defLongDesc);
                };
            }
            if (e.parentType == 'dataRow' && e.dataField == 'measure') {
                e.editorOptions.min = -this.MAX_MEASUREMENT;
                e.editorOptions.max = this.MAX_MEASUREMENT;
            }

        };
        gridConfig.onEditorPrepared = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPrepared', e);
           
        };
        gridConfig.onCellPrepared = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellPrepared', e);
            // Add defect description tool tip to defect code.  Only on a true defect row.
            $(e.cellElement).on("mousemove",() => {
                if ((e.rowType == 'data' && e.column.dataField == 'defectCode') && //Hide tool tip #32371
                    ((e.data.measurementType === 'A' && e.data.attribute) || (e.data.measurementType === 'V' && lodash.isNumber(e.data.measure))) && (e.data.measureFailQty > 0)) {
                    let found = false;
                    let tooltip = "";
                    for (let i = 0; i < (e.column.lookup.dataSource as any).length && !found; i++) {
                        found = e.column.lookup.dataSource[i].defectCode === e.displayValue;
                        if (found) {
                            tooltip = e.column.lookup.dataSource[i].defLongDesc;
                        }
                    }
                    if (found) {
                        e.cellElement.setAttribute('title', tooltip);
                    }
                }
            }); 

        }; 
        gridConfig.onRowRemoving = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowRemoving', e);
        };
        gridConfig.onInitNewRow = (e) => {
            // TODO: Fix hlog usage - $log.info('onInitNewRow', e);
        };
        gridConfig.paging = { "pageSize": 5 };
        gridConfig.stateStoring = this.sourceResultsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.sourceResultsGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadSICriteriaGrid() {
        this.siCritGridData = this.domain.getResultData().siCriteriaDTO;
        this.originalSiCritGridData = lodash.cloneDeep(this.siCritGridData);
        this.defectCodes = this.domain.getResultData().defectCodeList;
        // if (this.defectCodes.filter(item => !item.defectCode ? true : false).length == 0) {
        //     this.defectCodes.splice(0, 0, { businessUnit: this.userData.businessUnit, defectCode: null });
        // }
        this.operationStatus = this.domain.getResultData().gOperationStatusList;
        this.employeeSkills = this.domain.getResultData().gSkillsToEmpList;
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }
        this.userData = super.getUser().getUserData();
        this.data = this.domain.getResultData();
    }

    getGridAndData() {
        // TODO: Fix hlog usage - $log.info('Ri details getData()');

        // this.siCritGridData = this.domain.getResultData().siCriteriaDTO;
        // this.defectCodes =  this.domain.getResultData().defectCodeList;
        // this.operationStatus = this.domain.getResultData().gOperationStatusList;
        // this.employeeSkills =  this.domain.getResultData().gSkillsToEmpList;

        let domainData = this.domain.getSiData();
        if (domainData.risn) {
            this.fromState = domainData.fromState;
            this.readOnly = domainData.readOnly;
        } else {
            // this.fromState = this.stateParams.fromState;
            this.readOnly = this.stateParams.readOnly; 
          
            this.domain.addSiData({ "fromState": this.fromState, "readOnly": this.readOnly });
        }

        const params = lodash.merge({}, this.stateParams.data, { "lockRecord": !this.readOnly });
        // return this.ipDetailService.getIpInspectionDetails(params)
        //     .then(data => {
        let data: any = this.domain.getResultData();
        this.recordIsLocked = false;
        // TODO: Fix hlog usage - $log.info(`Message type received from server is : ${data.messageType}`);
        if (data.message) {
            if (data.messageType && data.messageType == "INFO") {
                const errorMessage = "This Record has already been locked by";
                if (data.message.substr(0, errorMessage.length) == errorMessage) {
                    // TODO: Fix hlog usage - $log.info(`Record Locked : ${data.message}`);
                    this.warningMessage = data.message;
                    this.recordIsLocked = true;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //If no criteria was loaded or any other server info/warning then display a message.
                    this.recordIsLocked = true;
                    // TODO: Fix hlog usage - $log.info('Server INFO/Warning message:', data.message);
                    this.warningMessage = data.message;
                   
                    this.tipSharedService.messageDialogBoxService.
                    show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.WarnAndNavToList();
                    });

                }
            } else if (data.messageType && data.messageType == "ERROR") {
                this.navigate(['error'], { "data": data.message });
            } else {
                //Do Nothing
            }
        }
        this.saveInspectionRowRequestDTO.inspStatus = data.inspStatus;
        this.saveInspectionRowRequestDTO.risn = data.risn;
        this.saveInspectionRowRequestDTO.loginId = data.whoModified;
        this.saveInspectionRowRequestDTO.whoModified = data.whoModified;
        this.saveInspectionRowRequestDTO.businessUnit = data.businessUnit;
        this.saveInspectionRowRequestDTO.qtyAccepted = data.qtyAccepted;
        this.saveInspectionRowRequestDTO.qtyRejected = data.qtyRejected;
        this.saveInspectionRowRequestDTO.hostOrderNumber = data.hostOrderNumber;
        this.saveInspectionRowRequestDTO.inspBy = data.whoModified;
        this.saveInspectionRowRequestDTO.supplier = data.supplier;

        this.data = data;
        this.domain.addSiData(this.data);
        // TODO: Fix hlog usage - $log.info("Received SI Record data:", data);
        //               this.isSaveHide = (this.data.ipPwadmin.editClosedInsp.toUpperCase() == "F") ? true : false;
        this.setScreenReadOnlyFlag();
        if (this.domain.isSiClosed() && (this.data.riPwadmin.editClosedInsp.toUpperCase() == "F")) {
            // TODO: Fix hlog usage - $log.info('You do not have the security authorization to edit closed inspections.');
            //                    this.warningMessage = 'You do not have the security authorization to edit closed inspections. Please contact your System Administrator.';
            //                    angular.element('#warnAndGoToList').modal('show');
        }

        //Set the list of possible serial numbers on the inpsection.
        this.serialList = data.serialList;
        this.serialDisplayList = [];
        if (this.serialList) {
            data.serialList.forEach(row => {
                this.serialDisplayList.push({ "serialNum": row.serialNum });
            });
        }
        this.serialDisplayList.push({ "serialNum": "" });
        // TODO: Fix hlog usage - $log.info('this.serialDisplayList ' + this.serialDisplayList);
        //Set the Status dropdown items list
        this.operationStatus = data.gOperationStatusList;
        if (!this.operationStatus) {
            this.operationStatus = [];
        }
        this.operationStatus.push({
            "statusCode":     "",
            "statusCodeDesc": ""
        });

        //Set the Defect Code dropdown items list
        this.defectCode = data.defectCodeList;

        if (!this.defectCode) {
            this.defectCode = [];
        }
        this.defectCode.push({
            "businessUnit": "",
            "defectCode":   ""
        });

        //The grid tosses an error if sortOrder is added to a column, So lets sort the criteria here by rowOrder.
        if (data.siCriteriaDTO) {
            data.siCriteriaDTO.sort((a, b) => {
                if (a.rowOrder > b.rowOrder) {
                    return 1;
                }
                if (a.rowOrder < b.rowOrder) {
                    return -1;
                }
                return 0;
            });
        }

        // FIX: Preserve unsaved measurements before overwriting siCriteriaDTO
        // Store a map of unsaved measurements/attributes keyed by unique row identifier
        const unsavedChanges = new Map<string, any>();
        if (this.siCriteriaDTO && this.siCriteriaDTO.length > 0) {
            this.siCriteriaDTO.forEach(row => {
                // Create unique key for each row using criteria identifiers
                const rowKey = `${row.critCode}_${row.critSN}_${row.critType}_${row.numResultSn}`;

                // Store unsaved measurements/attributes that exist in memory but might not be saved
                if (lodash.isNumber(row.measure) || row.attribute ||
                    lodash.isNumber(row.measurePassQty) || lodash.isNumber(row.measureFailQty)) {
                    unsavedChanges.set(rowKey, {
                        measure: row.measure,
                        attribute: row.attribute,
                        measurePassQty: row.measurePassQty,
                        measureFailQty: row.measureFailQty,
                        passQty: row.passQty,
                        failQty: row.failQty,
                        operationStatus: row.operationStatus,
                        defectCode: row.defectCode
                    });
                }
            });
        }

        this.siCriteriaDTO = data.siCriteriaDTO;

        // FIX: Restore unsaved measurements after loading from domain
        if (this.siCriteriaDTO && unsavedChanges.size > 0) {
            this.siCriteriaDTO.forEach(row => {
                const rowKey = `${row.critCode}_${row.critSN}_${row.critType}_${row.numResultSn}`;
                const savedChanges = unsavedChanges.get(rowKey);

                if (savedChanges) {
                    // Only restore if the domain data doesn't have the measurement
                    // (i.e., it was never saved to the database)
                    if (!lodash.isNumber(row.measure) && lodash.isNumber(savedChanges.measure)) {
                        row.measure = savedChanges.measure;
                        row.measurePassQty = savedChanges.measurePassQty;
                        row.measureFailQty = savedChanges.measureFailQty;
                    }
                    if (!row.attribute && savedChanges.attribute) {
                        row.attribute = savedChanges.attribute;
                        row.measurePassQty = savedChanges.measurePassQty;
                        row.measureFailQty = savedChanges.measureFailQty;
                    }
                    // Restore pass/fail quantities if they were updated
                    if (savedChanges.passQty !== undefined && row.passQty !== savedChanges.passQty) {
                        row.passQty = savedChanges.passQty;
                        row.failQty = savedChanges.failQty;
                    }
                    // Restore operation status and defect code if they were set
                    if (savedChanges.operationStatus && !row.operationStatus) {
                        row.operationStatus = savedChanges.operationStatus;
                    }
                    if (savedChanges.defectCode && !row.defectCode) {
                        row.defectCode = savedChanges.defectCode;
                    }
                }
            });
        }

        //If the inspection was created update the state data.
        //  this.entryStateParameters.risn = data.risn;

        this.resultAttachSettings.isViewOnly = this.recordIsViewOnly;

        //Calculate measurement pass/fail qtys since they are not stored in the database.
        if (this.siCriteriaDTO) {
            this.siCriteriaDTO.forEach(row => {
                if (row.numResultSn <= 0) {
                    alert('NumResult <= 0');
                    // TODO: Fix hlog usage - $log.error('Numresult error', row);
                }
                if (row.measurementType === 'V') {
                    if (!this.isSerialized && row.preloadQtyType === '1') {
                        row.measurePassQty = row.passQty;
                        row.measureFailQty = row.failQty;
                    } else {
                        if (lodash.isNumber(row.measure)) {
                            const measurementPassed = this.isMeasurementPass(row.measure, row.specMin, row.specMax, row.toleranceType);
                            row.measurePassQty = measurementPassed ? 1 : 0;
                            row.measureFailQty = measurementPassed ? 0 : 1;
                        } else {
                            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                                row.measurePassQty = 0;
                                row.measureFailQty = 0;
                            } else {
                                row.measurePassQty = 1;
                                row.measureFailQty = 0;
                            }
                        }
                    }
                }
                if (row.measurementType === 'A') {
                    if (!this.isSerialized && row.preloadQtyType === '1') {
                        row.measurePassQty = row.passQty;
                        row.measureFailQty = row.failQty;
                    } else {
                        if (row.attribute) {
                            row.measurePassQty = row.attribute.toUpperCase() === 'PASS' ? 1 : 0;
                            row.measureFailQty = row.attribute.toUpperCase() === 'FAIL' ? 1 : 0;
                        } else {
                            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                                row.measurePassQty = 0;
                                row.measureFailQty = 0;
                            } else {
                                row.measurePassQty = 1;
                                row.measureFailQty = 0;
                            }
                        }
                    }
                }
                row.serialAutoPop = this.isCriteriaSerialAutoPop(row); //Mark row to grey serial and piece cells.
            });
        }

        //JPC 8/18/16 ID#31946 IP Record Tools
        //this.ipToolUsageData = data.ipToolUsageData; //Todo update

        //Update grid configuration now that the inspection is loaded.
        this.gridCanEdit = !this.recordIsViewOnly;

        this.setupRedborders(); //JPC 4/11/16 ID#31953 Setup red-border validations.
        // });
    }

    setScreenReadOnlyFlag() {
        this.recordIsViewOnly = this.readOnly || this.recordIsLocked || (this.domain.isSiClosed() && (this.domain.riPwadmin.editClosedInsp.toUpperCase() == "F"));
    }

    //if there are existing open nonconformances associated to the inspection, prompt the user
    //to add the new failed criteria to an existing nonconformance.
    promptForNcCreation(saveMode) {
        // TODO: Fix hlog usage - $log.info('IpInspectionDetailController::promptForNcCreation()');

        this.saveMode = saveMode;

        showModal("#CreateNcPrompt");
    }

    //#34548 When there are existing NCs give the user a choice to create a standalone instead of adding defects to an existing NC.
    createNewNC() {
        
        //angular.element('#CreateNcPrompt').modal('hide');
        setTimeout(() => {
            this.openIpNcCriteriaSelect("save", null, null, this.saveMode);
        }, 250);
    }

    //if the user is saving the inspection and chooses not to create a nonconformance, just hide the popup window and refresh the inspection
    clickCreateNcQuestionCancel() {
        // TODO: Fix hlog usage - $log.info("clickCreateNcQuestionCancel");
        
        this.failedCritList = [];
        setTimeout(() => {
            this.saveInspection().then(result => {
                if (!this.StopNav) {
                    this.NavBack();
                } else {
                    this.StopNav = false;
                }
            });
        }, 250);
    }

    //ces/jwc 1/4/2017 #34017 - if we have failed criteria and only one serial number, then check for open NCs
    //related to the work order and serial number. If there are open NCs, then prompt the user to update an NC.
    // If no NC exists, open the IpNcCriteriaSelect screen without prompting the user.
    clickCreateNcQuestionOk() {
        // TODO: Fix hlog usage - $log.info("clickCreateNcQuestionOk");
       
        if (this.isSerialized && this.serialList.length === 1) { 
            this.sourceResultsService.getOpenNcData(this.data.orderNum, this.serialList[0].serialNum, this.data.businessUnit).then(result => {
                if (result.nonconformanceList && result.nonconformanceList.length > 0) {
                    this.openNcData = result.nonconformanceList;
                    this.promptForNcCreation("save");
                } else {
                    setTimeout(() => {
                        this.openIpNcCriteriaSelect("save", null, null, "save");
                    }, 250);
                }
            });
        } else {
            setTimeout(() => {
                this.openIpNcCriteriaSelect("save", null, null, "save");
            }, 250);
        }
    }

    //set red-borders on required fields using types/setup parameters and business rules.
    setupRedborders() {
        let canEdit = this.gridCanEdit;
        if (this.data.riSetup) {
            let r = this.data.riSetup.reqResultText != "N";
            this.validations.resultRemarks.required = r && canEdit;
            r = this.data.riSetup.reqInspectorRemarks != "N";
            this.validations.inspectorRemarks.required = r && canEdit;
        }
    }

    allowCriteriaValidationFromOperationStatus(operationStatus: string) {
        return this.sourceResultsService.allowCriteriaValidationFromOperationStatus(operationStatus, this.operationStatus);
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ((this.userData.menuAccessMap.RIfrmRIInspect2.accessType == "V") || (this.siResultsData.riRecord && this.siResultsData.riRecord.whoResp != this.userData.loginId) || (this.userData.restrictSupplier && this.siResultsData.inspStatus == "C")) {
            this.setScreenViewOnly();
        }
    }

    validateSetUp() {
        let supplierDetail = this.siResultsData.supplierStatus;
        if (supplierDetail != null) {
            let supplierStatus = supplierDetail.newStatus;
            if ((this.siConfigData.srStatusPrevent != null && this.siConfigData.srStatusPrevent == supplierStatus) || (this.siConfigData.srStatusPrevent2 != null && this.siConfigData.srStatusPrevent2 == supplierStatus) || (this.siConfigData.srStatusPrevent3 != null && this.siConfigData.srStatusPrevent3 == supplierStatus)) {
                this.notifyUser();
            }
        } else {
            this.notifyUser();
        }
    }

    notifyUser() {
        this.errorMessage = this.lang().CONTACT_ADMINISTRATION;
        if (this.siConfigData.dfltContact1) {
            this.errorMessage = this.siConfigData.dfltContact1;
        }
        if (this.siConfigData.dfltContact2) {
            this.errorMessage = this.errorMessage + " " + this.siConfigData.dfltContact2;
        }
        this.tipSharedService.messageDialogBoxService.show(this.errorMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        this.setScreenViewOnly();
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        if (this.data.message) {
            this.warningMessage = this.data.message;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

        } else {
            this.recordIsViewOnly = true;
            this.standardTextAttachSettings.isViewOnly = true;
            if (this.instructionAttachSettings) { this.instructionAttachSettings.isViewOnly = true; }
            if (this.resultAttachSettings) { this.resultAttachSettings.isViewOnly = true; }
            if (this.inspectorRemarksAttachSettings) { this.inspectorRemarksAttachSettings.isViewOnly = true; }
            if (this.ncAttachSettings) { this.ncAttachSettings.isViewOnly = true; }
            this.sourceResultsgridCanEdit = false;
        }
    }

    stripMetaTitleTag(textHTML: string) {
        let htmlText = textHTML;
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        return wrapped.html();
    }

    getDefaultContacts() {
        let selected = this.domain.getResultData();
        if (selected && selected.supplier) {
            let params = {
                "supplier":     selected.supplier,
                "siteCode":     ((selected.riRecord && selected.riRecord.siteCode) ?  selected.riRecord.siteCode : this.userData.businessUnitObj.defaultSiteCode),
                "businessUnit": selected.businessUnit
            };
            this.sourceResultsService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.lang().VIEW_PERSON_APPR_GRP;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else {
                    if (data.contactList.length > 0) {
                        this.defaultContacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            this.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    isNullOrEmpty(field: any) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    reassignSiPrompt() {
        if (!isNullOrEmpty(this.siResultsData.risn) && this.siResultsData.risn != 0) {
            if (this.userData.restrictSupplier && this.defaultContacts.length == 0) {
                this.warningMessage = this.lang().NO_CONTACT_FOR_REASSIGN;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            } else {
               
                this.reassigneeFindForm.loadComponent().then(element => {
                    element.openReassignModal();
                })
            }
        } else {
            this.warningMessage = this.lang().SAVE_BEFORE_REASSIGN;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

        }
    }

    reassignSi(record) {
        if (!isNullOrEmpty(this.siResultsData.risn) && this.siResultsData.risn != 0) {
            let params: ReassignSiRequestDTO = {
                "risn":           this.siResultsData.risn,
                "supplierNumber": this.siResultsData.supplier,
                "newSiWhoResp":   record.newWhoResp,
                "businessUnit":   this.siResultsData.businessUnit,
            };
            this.sourceResultsService.reassignSi(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info("reassignSi: " + data);
                // TODO: Fix hlog usage - $log.info("message: " + data.message);
                if (data.message) {
                    this.warningMessage = this.lang()[data.message];
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else {
                    this.domain.siInitData.riRecord = data.siRecords;
                    super.setHeaderInfo(data.siRecords);
                    this.warningMessage = this.lang().RECORD_REASSIGNED + " " + data.siRecords.whoResp;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                }
            });
        } else {
            this.warningMessage = this.lang().SAVE_BEFORE_REASSIGN;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

        }
    }

    getSIRecords(): void {
        let siRecord = this.siRecord;
        let reqParams = {
            "risn":         siRecord.risn,
            "supplier":     siRecord.supplier,
            "lotQty":       siRecord.lotQty,
            "poNumber":     lodash.toUpper(siRecord.poNumber),
            "poLine":       siRecord.lineNumber,
            "partNumber":   siRecord.partNumber,
            "manufacturer": siRecord.manufacturer,
            "inspStatus":   siRecord.inspStatus,
        };
        let defer = this.getSiIdentification(reqParams, true);
        defer.subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received Selected Row Data: ', data);
            if (data.message) {
                this.navigate(['error'], { "data": data.message });
            } else {
                if (data) {
                    this.domain.setDomainData(data);
                    this.siResultData = data;
                    this.domain.setResultData(this.siResultData);
                    this.loadSICriteriaGrid();
                    this.activate();
                    super.setHeaderInfo(this.siRecord); 
                }
            }
        });
    }

    geStandardTextGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sourceResultsService.getStandardTextGridColumns(this.lang());
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes([0]);
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (lodash.isObject(e) && lodash.isObject(e.selectedRowsData[0])) {
                this.getStandardTextMemo(e.selectedRowsData[0]);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardTextMemo(selectedRowData) {
        let standardTextMemoReqDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standardTextMtsn,
            "businessUnit": selectedRowData.businessUnit
        };
        if (standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0) {
            this.sourceResultsService.getMemoText(standardTextMemoReqDto)
                .subscribe(data => {
                    this.standardTextModalValue = data.text;
                });
        } else {
            this.standardTextModalValue = '';
        }
        this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
		this.standardTextAttachTemplate = selectedRowData.attachmentGrpTemplate;
    }

    showStandardText() {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        let params = {
            "businessUnit":        this.userData.businessUnit,
            "appliesToRiCriteria": "T",
        };
        this.sourceResultsService.getSiStandardText(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.warningMessage = this.lang()[data.message];
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else {
                    this.standardTextGridData = data.standardTexts;
                    showModal("#standardTextSelect");
                    // this.domain.setCAList(this.caListGridData);
                }
            });
    }

    appendStandardText() {
        this.resultRemarks = (this.resultRemarks || '') + '\n' + (this.standardTextModalValue || '');
        //this.updateDiscrepancyText();

        if (this.standardTextAttachSettings.attachmentGrp || this.standardTextAttachTemplate) {
            let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrpTemplate = this.standardTextAttachTemplate;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.resultAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.resultAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.resultAttachSettings.attachmentGrp;

            this.sourceResultsService.copyAttachments(copyAttachmentsDTO)
                .subscribe(data => {
                    this.resultAttachSettings.attachmentGrp = this.resultAttachSettings.attachmentGrp = data;
                    this.isAttachmentRevised = 'T';
                });
        }
    }

    appendResultAttachments() {
        if (this.resultAttachSettings.attachmentGrp != 0) {
            var copyAttachmentsDTO: any = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.resultAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.resultAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.resultAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.ncAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.ncAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.ncAttachSettings.attachmentGrp;

            this.sourceResultsService.copyAttachments(copyAttachmentsDTO)
                .subscribe(data => {
                    this.ncAttachSettings.attachmentGrp = this.ncAttachSettings.attachmentGrp = data;
                    this.isAttachmentRevised = 'T'; 
                    this.ncDiscrepancyAttachments(this.ncAttachSettings.attachmentGrp);
                });
        }
    }

    loadInspectorRemarksMemo() {

        let inspectorRemarksParams: MemoRequestDTO = {};
        
        if(!lodash.isEqual(this.domain.siInitData, {})) {
    
        inspectorRemarksParams = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         this.domain.siInitData.riRecord.lotResultMtsn,
            "businessUnit": this.domain.siInitData.riRecord.businessUnit
        };
     }

        if (inspectorRemarksParams.mtsn != null && inspectorRemarksParams.mtsn != 0) {
            this.sourceResultsService.getMemoText(inspectorRemarksParams).subscribe(data => {
                this.inspectorRemarks = data.text;
                this.initialInspectorRemarks = this.inspectorRemarks;
            });
        } else {
            this.inspectorRemarks = '';
            this.initialInspectorRemarks = this.inspectorRemarks;
        }

        this.inspectorRemarksAttachSettings.businessUnit = this.domain.siInitData.riRecord.businessUnit;
        this.inspectorRemarksAttachSettings.attachmentGrp = this.domain.siInitData.riRecord.attachmentGrp;
        this.inspectorRemarksAttachSettings.isViewOnly = this.recordIsViewOnly;
    }

    //**Get all the data to Initiate SI and store into domain for use in another tabs*/
    getSiIdentification(rowData: any, lockRecord: boolean) {
        return this.sourceResultsService.getSiIdentificationData(rowData, lockRecord);
    }

    openZoomMemoForm(element: ZoomElementDataType) {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element);
    }

    getEditorConfigForIns() {
       
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = true;
     
        setHtmlConfigToComponent(this.configMemoHtmlEditor, editorConfig);

    }

    getEditorConfigForResult() {
       
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.resultsRemarksChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.recordIsViewOnly || this.currentRowIsReadOnly || this.suppressCriteria;

        setHtmlConfigToComponent(this.resultsMemoHtmlEditor, editorConfig);
       
        return editorConfig;
    }

    getEditorConfigForInspRem() {
   
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    // this.inspectorRemarksChanged();  During migration we did not find this method.
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.recordIsViewOnly ;
       
        setHtmlConfigToComponent(this.instructionRemarksHtmlEditor, editorConfig);

    }

    getImage(): string {
        let img: any = `data:image/*;base64,${this.inpsectionImage}`;
        img = this.domSanitizer.bypassSecurityTrustResourceUrl(img)
        return img;

   }

   updateDmWhereUsedList(): void {
       const instructionSettings = this.instructionMemoAttachment.settings();
       const resultsSettings = this.resultsAttachment.settings();
       this.instructionAttachSettings = {
           ...instructionSettings,
           prevAttachGrp: instructionSettings.attachmentGrp,
           attachmentGrp: this.saveInspectionRowRequestDTO.inspectorRemarksAttachmentGrp
       };
       this.resultAttachSettings = {
           ...resultsSettings,
           prevAttachGrp: resultsSettings.attachmentGrp,
           dmWhereUsedDTOList: []
       };
       for (let savedRow of this.siCritGridData) {
           let prevRow = this.originalSiCritGridData?.find(row => row.pk == savedRow.pk);
           if (!prevRow || savedRow.resultAttachmentGrp != prevRow.resultAttachmentGrp) {
               this.resultAttachSettings.dmWhereUsedDTOList.push({
                   prevAttachGrp: prevRow ? prevRow.resultAttachmentGrp : 0,
                   attachmentGrp: savedRow.resultAttachmentGrp ?? 0,
                   moduleType:    this.resultAttachSettings.moduleType,
                   businessUnit:  this.resultAttachSettings.businessUnit,
               });
           }
       }

       // Use new method with settings directly (avoids timing issues)
       TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
           [this.resultAttachSettings, this.instructionAttachSettings],
           this.resultsAttachment.attachmentService,
           this.resultsAttachment.lang()
       );
   }

   cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
    // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
    switch (eventType) {
        case "stateChange":
            super.cleanup();
            // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
            if (transitionInfo.goingToState != "/app/sourceinspection/sourceidentification") {
                this.unlockInspection(false);
                return true;
            }
            break;
        case "unloadHandler":
        case "tip:logout":
            super.cleanup(eventType);
            break;
    }
    return true;
    }

    inspectorRemarksChanged() {
        // there is no implementation inside in method 
    }

}

