import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { SourceInspectionDomain } from "../sourceInspection.domain";
import { SourceInspectionService } from "../sourceInspection.service";
import { SourceInspectionCommonController } from "../sourceInspectionCommon.controller";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { SourceIdentificationService } from "./sourceIdentification.service";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { InfoDrillDownType, InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { getSerialsFromFile } from "src/sm_client/app/utils/fileReadUtils";
import { SiInitiateResponseDTO } from "src/sm_client/app/common/dataservice/dto/siInitiateResponseDTO.model";
import { RiRecord } from "src/sm_client/app/common/dataservice/domain/riRecord.model";
import { TipUiSortableComponent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { DxChartModule } from 'devextreme-angular/ui/chart';
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";

@Component({
    selector: 'source-identification',
	templateUrl: './sourceIdentification.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipInfoDrilldownComponent,
        DxChartModule,
        TipUiSortableComponent,
        TipUiSortableComponent,
        TipQaUiComponent
    ]
})
export class SourceIdentificationComponent extends SourceInspectionCommonController implements OnInit, OnDestroy {
    fromState: string;
    internalUser: boolean;
    siIdentificationData: any;
    siConfigData: any;
    siResultsData: any;
    recordIsViewOnly: boolean;
    invalidInput: boolean;
    sourceIdentificationGridContainer: string;
    siRecord: RiRecordExt;
    selectedRowData: any;
    sortableOptionsCriticalView: TipUiSortableOptions;
    criticalView: TipQaUiElement[];
    sortableOptionsQuantityView: TipUiSortableOptions;
    quantityView: TipQaUiElement[];
    dataResponseDue: boolean;
    serialsList: string[] = [];
    siResultData: SiInitiateResponseDTO;
    serialPattern: string;
    startSerialNum: string;
    endSerialNum: string;
    invalidSerialRange: boolean;
    invalidSerialRangeMessage: string;
    infoMessage: string;
    canInitiateRecord: boolean;
    errorMessage: string;
    stateName: string;
    numberOfSn: any;

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(public sourceIdentificationService: SourceIdentificationService, domain: SourceInspectionDomain, tipSharedService: TipSharedService, sourceInspectionService: SourceInspectionService, router: Router)  {
        super("sourceInspection", sourceInspectionService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'SI_RECORD_CHANGED', () => {
             this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(),  {});
            this.activate();
        } );
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {
        
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.siIdentificationData = this.domain.getDomainData();
        this.siConfigData = this.domain.getSiConfig();
        this.siResultsData = this.domain.getDomainData();
        this.recordIsViewOnly = false;
        this.invalidInput = true;
        this.defaultReadOnly();
        this.activate();
        this.sourceIdentificationGridContainer = 'sourceIdentificationGridContainer';
        this.initUISortingOptions();
        //this.sourceIdentificationGridConfig = this.listGetGridConfig();
        this.loadSIIdentificationData();
        this.validateSetUp();
       
    }

    activate () {
        super.activate();
        this.siRecord = {};
        this.selectedRowData = {};
    }

    assingViewDataSources ( criticalView: TipQaUiElement[], quantityView: TipQaUiElement[] ) {
     
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(quantityView);

    }

    initUISortingOptions () {
        this.sortableOptionsCriticalView = {
            // 'ui-floating': true,
            "stop":        ( e ) => {
                var logEntry = this.criticalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };

        this.sortableOptionsQuantityView = {
            // 'ui-floating': true,
            "stop":        ( e ) => {
                var logEntry = this.quantityView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "supplier",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.siRecord,
                "bindValue":      "supplier",
            },
            {
                "id":             "siteCode",
                "elementType":    "input",
                "displayLabelID": "SITE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":    this.siRecord,
                "bindValue":      "siteCode",
            },
            {
                "id":             "partNumber",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.siRecord,
                "bindValue":      "partNumber",
            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":             this.siRecord,
                "bindValue":               "startedBy",
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownStartedBy.bind(this),
                "dataSourceName": "drilldownStartedBy"
            },
            {
                "id":             "dateInsp",
                "elementType":    "date",
                "displayLabelID": "DATE_INSPECTION_STARTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.siRecord,
                "bindValue":      "dateInsp",
            },
            {
                "id":             "partDesc",
                "elementType":    "input",
                "displayLabelID": "DESCRIPTION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":      this.selectedRowData,
                "bindValue":      "partDesc",
            },
            {
                "id":                      "whoResp",
                "elementType":             "input",
                "displayLabelID":          "ASSIGNED_TO",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.siRecord,
                "bindValue":               "whoResp",
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownAssignedTo.bind(this),
                "dataSourceName": "drilldownAssignedTo"
            },
            {
                "id":             "lotQty",
                "elementType":    "input",
                "displayLabelID": "INSPECTION_QTY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.siRecord,
                "bindValue":      "lotQty",
            },
            {
                "id":             "partRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.siRecord,
                "bindValue":      "partRevision",
            },
            {
                "id":                      "inspBy",
                "elementType":             "input",
                "displayLabelID":          "INSPECTED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.siRecord,
                "bindValue":               "inspBy",
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownInspectedBy.bind(this),
                "dataSourceName": "drilldownInspectedBy"
            },
            {
                "id":             "dateCompleted",
                "elementType":    "date",
                "displayLabelID": "DATE_COMPLETED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.siRecord,
                "bindValue":      "dateCompleted",
            },
            {
                "id":             "manufacturer",
                "elementType":    "input",
                "displayLabelID": "MANUFACTURER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.siRecord,
                "bindValue":      "manufacturer",
            },
            {
                "id":             "dateSourceInspDue",
                "elementType":    "date",
                "displayLabelID": "DATE_SOURCE_INSPECTION_DUE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.siRecord,
                "bindValue":      "dateSourceInspDue",
            },
            {
                "id":             "reinspect",
                "elementType":    "checkbox",
                "displayLabelID": "REINSPECTION",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSource": this.siRecord,
                "bindValue":      "reinspect",
            }
    ];
        this.quantityView = [
            {
                "id":             "poNumber",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.siRecord,
                "bindValue":      "poNumber",
            },
            {
                "id":             "releaseNum",
                "elementType":    "input",
                "displayLabelID": "RELEASE_NUM",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.siRecord,
                "bindValue":      "releaseNum",
            },

            {
                "id":             "lineNumber",
                "elementType":    "input",
                "displayLabelID": "PO_LINE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.siRecord,
                "bindValue":      "lineNumber",
            },
            {
                "id":             "partCriticalityCode",
                "elementType":    "input",
                "displayLabelID": "PART_CRITICALITY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.siRecord,
                "bindValue":      "partCriticalityCode",
            },
            {
                "id":             "commRefNum",
                "elementType":    "input",
                "displayLabelID": "COMMODITY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":    this.siRecord,
                "bindValue":      "commRefNum",
            },
            {
                "id":             "srcDateInserted",
                "elementType":    "date",
                "displayLabelID": "DATE_SOURCE_INSERTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.siRecord,
                "bindValue":      "srcDateInserted",
            },
            {
                "id":             "dueDate",
                "elementType":    "date",
                "displayLabelID": "DATE_RESPONSE_DUE",
                "isVisible":      true,
                "isReadOnly":     this.dataResponseDue,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":    this.siRecord,
                "bindValue":      "dueDate",
            }
    ];
    }

    loadSIIdentificationData () {
        this.lockInspection();
        this.bindDataToScreen();
        this.setCanInitiateRecord();
    }

    /** bindDataToScreen binds the SI information to the UI: Fields, grids and the SI Objective attachment bar. */
    bindDataToScreen () {
        this.siRecord = this.siIdentificationData.riRecord ? this.siIdentificationData.riRecord : this.siRecord;
        this.selectedRowData = this.siIdentificationData;
        this.formatDate();
        this.loadSIUILayout();
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadSIUILayout () {
        this.updateReadOnly();
        this.defaultUiFields();
        this.assingViewDataSources( this.criticalView, this.quantityView );
        this.applyMenuItemAccess();
    }

    // Initiate Criteria on status of W
    initiateCrit () {
        let params = {
            "riRecord": this.siIdentificationData.riRecord,
            "serials":  this.serialsList
        };

        this.sourceIdentificationService.getInitiatedCritData( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received Selected Row Data: ', data );
                if ( data.message ) {
                    this.navigate(['error'], { "data": data.message });
                } else {
                    this.domain.setDomainData( data );
                    this.siResultData = data;
                    this.siRecord = this.siResultData.riRecord;
                    this.domain.setResultData( this.siResultData );
                    super.setHeaderInfo( this.siResultData.riRecord);
                    this.setCanInitiateRecord();
                }
            } );
    }

    applyMenuItemAccess () {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ( (this.userData.menuAccessMap.RIfrmRIInspect2.accessType == "V" ) || ( this.siIdentificationData.riRecord && this.siIdentificationData.riRecord.whoResp != this.userData.loginId ) ) {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly () {
        this.recordIsViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
        if ( this.siIdentificationData.message ) {
            this.warningMessage = this.siIdentificationData.message;
        
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    initiateSI () {
        if ( this.siRecord.isSerialized == "F" ) {
            showModal('#userInput');
        } else {
            showModal('#siSerial');
        }
    }

    yesInitSi () {
       showModal('#siSerial');
    }

    /**set the default isReadOnly status */
    defaultReadOnly () {
        this.dataResponseDue = true;
    }

    /** update isReadOnly status base on conditions*/
    updateReadOnly () {
        if ( this.internalUser && this.siIdentificationData.inspStatus == "C" ) {
            if ( this.siIdentificationData.riPwadmin.editClosedInsp == "T" ) {
                this.dataResponseDue = false;
            } else {
                this.dataResponseDue = true;
            }
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate () {
        if ( this.siRecord ) {
            this.siRecord.srcDateInserted = this.siRecord.srcDateInserted ? frmtDateToDate( this.siRecord.srcDateInserted ) : null;
            this.siRecord.dueDate = this.siRecord.dueDate ? frmtDateToDate( this.siRecord.dueDate ) : null;
            this.siRecord.dateInsp = this.siRecord.dateInsp ? frmtDateToDate( this.siRecord.dateInsp ) : null;
            this.siRecord.dateCompleted = this.siRecord.dateCompleted ? frmtDateToDate( this.siRecord.dateCompleted ) : null;
        }
    }

    unlockInspection ( isCleanup: boolean ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "whoModified":  this.userData.loginId,
            "risn":         this.siIdentificationData.risn
        };
        // TODO: Fix hlog usage - $log.info( 'params: ' + params );
        this.sourceIdentificationService.unlockSourceInspection( params, isCleanup ).subscribe();
    }

    lockInspection () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "whoModified":  this.userData.loginId,
            "risn":         this.siIdentificationData.risn
        };

        if ( this.siIdentificationData.risn > 0 ) {
            this.sourceIdentificationService.lockSourceInspection( params ).subscribe();
        }
    }

    clearSerialNums () {
        this.serialPattern = '';
        this.startSerialNum = '';
        this.endSerialNum = '';
        this.invalidSerialRange = false;
        this.invalidSerialRangeMessage = '';
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        getSerialsFromFile().then((serials: string[]) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.serialsList,
                    "quantity":              this.domain.currentSelectedRI.lotQty,
                    "serialPattern":         this.serialPattern,
                    "moduleType":            'RI',
                    "partNumber":            this.domain.currentSelectedRI.partNumber,
                    "checkDupPnSn":          this.domain.riSetup.checkDupPnSn,
                    "businessUnit":          this.domain.currentSelectedRI.businessUnit
                };
                this.sourceIdentificationService.validateSerialNumbers(params).subscribe(data => {
                    if (data.message) {
                        switch (data.messageCode) {
                            case 4:
                                this.invalidSerialRange = false;
                                if (this.domain.riSetup.checkDupPnSn == "M") {
                                    this.invalidInput = false;
                                    this.infoMessage = this.vari[0].DUPLICATE_SERIAL_M;
                                    // angular.element('#confirmModalRiSerial').modal('show');
                                }
                                if (this.domain.riSetup.checkDupPnSn == "P") {
                                    this.invalidInput = true;
                                    this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
                                    // angular.element('#warningMessRiSerial').modal('show');
                                }
                                break;
                            default:
                                this.invalidSerialRange = true;
                                this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                                if (data.message == 'SERIAL_IS_TOO_LONG') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                                } else if (data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.errorPattern);
                                }
                        }
                    } else {
                        for (let serial of data.serialNumbers) {
                            this.serialsList.push(serial);
                        }
                        this.invalidInput = false;
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    generateSerialNums () {
        let params = {
            "serialPattern":  this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial":   this.endSerialNum,
            "quantity":       this.siRecord.lotQty - this.serialsList.length,
            "moduleType":     "SI",
            "checkDupPnSn":   this.siConfigData.checkDupPnSn,
            "businessUnit":   this.siRecord.businessUnit
        };

        this.sourceIdentificationService.getSerialNumberRange( params ).subscribe( data =>{
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';

            if ( data.message ) {
                this.invalidSerialRange = true;
                switch ( data.messageCode ) {
                    case 1: {
                        let msg = this.vari[0].SN_END_MATCH_EXPECTED;
                        this.invalidSerialRangeMessage = msg.replace( "%1%", data.messageText );
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    case 4:
                        this.invalidSerialRange = false;
                        if ( this.siConfigData.checkDupPnSn == "M" ) {
                            this.invalidInput = false;
                            this.infoMessage = this.vari[0].DUPLICATE_SERIAL_M;
                            this.tipSharedService.messageDialogBoxService.show(this.infoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL).then(
                                (res) => {
                                    if(res === this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.reinspectRecord();
                                    } 
                                }
                            )
                        }
                        if ( this.siConfigData.checkDupPnSn == "P" ) {
                            this.invalidInput = true;
                            this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.message + " " + data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.vari[0][data.message] + " " + data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                }
            } else {
                if (data.serialNumbers.length + this.serialsList.length <= this.siRecord.lotQty) {
                    this.serialsList = data.serialNumbers;
                    this.invalidInput = false;
                } else {
                    this.invalidSerialRange = true;
                    this.invalidSerialRangeMessage = this.getVariMessage('SERIAL_NUMBERS_MUST_BE_LESS_THAN_OR_EQUAL_TO_THE_LOT_QUANTITY');
                }
            }
        } );
    }

    reinspectRecord () {
        this.siIdentificationData.riRecord.reinspect = "T";
    }

    setCanInitiateRecord () {
        this.canInitiateRecord = ( this.siRecord.inspStatus == 'W' ) && ( !this.recordIsViewOnly );
    }

    validateSetUp() {
        let supplierDetail = this.siResultsData.supplierStatus;
        if (supplierDetail != null) {
            let supplierStatus = supplierDetail.newStatus;
            if ((this.siConfigData.srStatusPrevent != null && this.siConfigData.srStatusPrevent == supplierStatus) || (this.siConfigData.srStatusPrevent2 != null && this.siConfigData.srStatusPrevent2 == supplierStatus) || (this.siConfigData.srStatusPrevent3 != null && this.siConfigData.srStatusPrevent3 == supplierStatus)) {
                this.notifyUser();
            }
        } else if (this.siConfigData.srStatusPrevent != null && this.siConfigData.srStatusPrevent != "" && this.siConfigData.srStatusPrevent2 != null && this.siConfigData.srStatusPrevent2 != "" && this.siConfigData.srStatusPrevent3 != null && this.siConfigData.srStatusPrevent3 != "") {
            this.notifyUser();
        }
    }

    notifyUser () {
        this.errorMessage = this.vari[0].CONTACT_ADMINISTRATION;
        if ( this.siConfigData.dfltContact1 ) {
            this.errorMessage = this.siConfigData.dfltContact1;
        }
        if ( this.siConfigData.dfltContact2 ) {
            this.errorMessage = this.errorMessage + " " + this.siConfigData.dfltContact2;
        }
        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    drilldownStartedBy() {
        this.viewInfoDrilldown(this.siRecord.startedBy, this.vari[0].STARTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownAssignedTo() {
        this.viewInfoDrilldown(this.siRecord.whoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownInspectedBy() {
        this.viewInfoDrilldown(this.siRecord.inspBy, this.vari[0].INSPECTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown(value: string, caption: string, type: InfoDrillDownType): void {
        //caption is the title for said drilldown
        if (!isNullOrEmpty(value) && type != null) {
            let userData = this.angularDataService.getUser().getUserData();
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };

            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

}

type dateType = "srcDateInserted"  | "dueDate" | "dateInsp"  | "dateCompleted";

interface RiRecordExt extends Omit<RiRecord, dateType> {
    srcDateInserted?: Date | string;
    dueDate?: Date | string;
    dateInsp?: Date | string;
    dateCompleted?: Date | string;
}
