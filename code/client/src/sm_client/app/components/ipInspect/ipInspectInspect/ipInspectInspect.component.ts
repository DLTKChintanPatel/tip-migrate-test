// LINT_TAG 3CA7F3BA61195440C804BCC4BCB36EAFBE0914A86C3D719BF17A2C4D93B778D4
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import moment from 'moment';
import lodash from 'lodash';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDeleteRow, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridSelectRowsByIndexes, gridSaveEditData, gridRefresh } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openMemoTextFindForm } from '../../common/memoTextFindForm/memoTextFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { checkSkillValidation } from '../../common/skillValidation/skillValidation.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { openCritRecMeasurementPopUp } from '../../common/critRecMeasurementsPopUp/critRecMeasurementsPopUp.controller';
import { openSkillLevelOverride } from "../../common/skillLevelOverride/skillLevelOverride.controller";
import { openAssetUsageEntry } from '../../common/critAssetUsageEntry/critAssetUsageEntry.controller';
import {IpInspectCommonController} from "../ipInspectCommon.controller";
import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";

import value from "*.html";
import {message} from "gulp-typescript/release/utils";
import {any} from "@uirouter/angular";
import {IpInspectIdentService} from "../ipInspectIdent/ipInspectIdent.service";
import {NotificationService} from "../../../common/notification/notification.svc";
import {IpInspectDomain} from "../ipInspect.domain";
import {IpTypeParamsDomain} from "../../ipInspectAdministration/IpTypeParams/IpTypeParams.domain";
import {IpInspectService} from "../ipInspect.service";
import {IpInspectInspectService} from "./ipInspectInspect.service";
import {GridComponent} from "../../tipBasicComponents/grid/grid.component";
import {IPInspectionResponseDTO} from "../../../common/dataservice/dto/iPInspectionResponseDTO.model";
import {GridHelper} from "../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../tipBasicComponents/grid/gridDataSource.util";
import {InspectionCriteriaDTO} from "../../../common/dataservice/dto/inspectionCriteriaDTO.model";
import {TipGridConfig} from "../../tipBasicComponents/grid/grid.types";
import {TipInfoDrilldownComponent} from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import {LazyLoadedChildHelper} from "../../../sharedTools/LazyLoadedChildHelper";
import {MemoTextFindFormComponent} from "../../common/findFormAngular/memoTextFindForm/memoTextFindForm.component";
import {IpFaiDetaillistResponseDTO} from "../../../common/dataservice/dto/ipFaiDetaillistResponseDTO.model";
import {IpFirstReceipt} from "../../../common/dataservice/domain/ipFirstReceipt.model";
import {TipSkillValidationComponent} from "../../common/tipSkillValidation/tipSkillValidation.component";
import {TipSkillLevelOverrideComponent} from "../../common/tipSkillLevelOverride/tipSkillLevelOverride.component";
import {IpNumCustDataCalcHistDTO} from "../../../common/dataservice/dto/ipNumCustDataCalcHistDTO.model";
import {isNullOrEmpty} from "../../../utils/objectUtils";
import {CommonCriteriaFindFormComponent} from "../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component";
import {SerialDTO} from "../../../common/dataservice/dto/SerialDTO.model";
import {AssetNumberFindFormComponent} from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent} from "../../../utils/dxUtils/dxHtmlUtils";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {firstValueFrom} from "../../../utils/observableUtils";
import {InspectionSaveCritDTO} from "../../../common/dataservice/dto/inspectionSaveCritDTO.model";
import {reject, resolve} from "q";
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
var inputElem = null;
@Component({
    selector: 'ip-inspect-inspect',
    templateUrl: './ipInspectInspect.html'
})
export class IpInspectInspect extends IpInspectCommonController implements OnInit, OnDestroy, AfterViewInit {
    resultRemarksAttachSettings: TipAttachmentSettings;
    instructionAttachSettings: TipAttachmentSettings;
    faiAttachSettings: TipAttachmentSettings;
    instructionEditAttachSettings: TipAttachmentSettings;
    ipInspectInspectionGridContainer:string;
    ipInspectInspectionGridGenericName:string;
    ipFaiDetailGridContainer:string;
    ipToolUsageGridContainer:string;
    RIToolListingGridContainer:string;
    RIToolUsageGridGenericName:string;
    isReload: boolean;
    sfeRO:boolean;
    showInspectionText:boolean;
    validatingSkillLevel:boolean;
    validationData: any;
    validatingSkillLevelValue:any;
    validatingSkillLevelValueSn:any;
    criteriaAccountabilityType:any;
   // domain.selectedCriteria:any;
   // domain.selectedRowIndex:number;
    reqToolListingData:any;
    zoom:number;
    inspectionImage:any;
    transparentImage:any;
    ipInspectInspectiongridCanEdit:boolean;
    critRequiredTools:any;
    ipToolUsageData:any;
    toolNumEntry:any;
    criteriaToolUsageData:any;
    isInAutoAcceptMode:boolean;
    inspectionData:any;
    instructionsEditMemo:string;
    customDataCalcGridContainer: string;
    retrievalMethods:any;
    actionList:any;
    findingList:any;
    serialList: SerialDTO[];
    isUpDownOrEnterKeyPressed:boolean;
    isViewOnly: boolean;
    validatedCriteria: boolean;
    insertCriteriaObj:any;
    updateBlankCriteria:boolean;
     moduleType:string = "IP";
    resultEditor:any;
    ipFaiDetailGridData: IpFirstReceipt[];
    faiTextArea: string;
    customDataMachineFunctioning: boolean;
    isInPollingMode: boolean;
    currentCritCodeDeviceId:string;
    currentCritCodeMachineDataRetrievalMethod:string;
    machineVariableActual:string;
    editCustomDataRow:boolean;
    instructionsExpanded: boolean;
    resultEditorHeight:number;
    instructionEditorHeight: number;
    resultRemarksExpanded:boolean;
    autoAcceptMachineStartIndex: number;
    currentIpNumCustomData: IpNumCustDataCalcHistDTO;
    customDataCalcGridData: any;
    currentCustomGrid: any;
    critCodeDesc:string;
    numOfCustomRows:number;
    customDataCalcIndex: number;
    restrictCriteriaOpForNotWaitingInsp: boolean;
    ipInspectInspectWarningData: string[];
    customDataCalcGridInstance: any;

    tmpSelectedCriteria: InspectionCriteriaDTO;
    ipOperationToCommRelGridDataSource: TipGridDataSource<InspectionCriteriaDTO>;
    ipInspectInspectionGridHelper: GridHelper;
    ipInspectInspectionGridConfig: TipGridConfig<InspectionCriteriaDTO>;
    customDataCalcGridConfig:TipGridConfig<any>;
    ipFaiDetailGridConfig: TipGridConfig<IpFirstReceipt>;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set InfoDrilDownFindFormInit(e: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(e);
    }
    memoTextFindForm = new LazyLoadedChildHelper<MemoTextFindFormComponent>();
    @ViewChild(MemoTextFindFormComponent) set MemoTextFindFormInit(e: MemoTextFindFormComponent) {
        this.memoTextFindForm.componentSetter(e);
    }
    skillLevelValidation = new LazyLoadedChildHelper<TipSkillValidationComponent>();
    @ViewChild(TipSkillValidationComponent) set SkillValidationModalInit(e: TipSkillValidationComponent) {
        this.skillLevelValidation.componentSetter(e);
    }

    skillLevelOverrideModal = new LazyLoadedChildHelper<TipSkillLevelOverrideComponent>();
    @ViewChild(TipSkillLevelOverrideComponent) set SkillOverrideModalInit(e: TipSkillLevelOverrideComponent) {
        this.skillLevelOverrideModal.componentSetter(e);
    }

    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    @ViewChild(CommonCriteriaFindFormComponent) set CommonCriteriaFindFormInit(e: CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindForm.componentSetter(e);
    }

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set AssetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    @ViewChild("InstructionsCommentsTextEditor") instructionsCommentsTextEditor: DxHtmlEditorComponent;
    @ViewChild("ResultsCommentsTextEditor") resultsCommentsTextEditor: DxHtmlEditorComponent;
    @ViewChild("InstructionsCommentsAttachment") instructionsCommentsAttachment: TipAttachmentBarComponent;
    @ViewChild("ResultsCommentsAttachment") resultsCommentsAttachment: TipAttachmentBarComponent;
    @ViewChild("FaiCommentsAttachment") faiCommentsAttachment: TipAttachmentBarComponent;
    @ViewChild("InstructionEditAttachment") instructionEditAttachment: TipAttachmentBarComponent;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    @ViewChild('ipInspectManageRows', { static: false }) ipInspectManageRows: ElementRef;
    @ViewChild('ipInsertCriteria', { static: false }) ipInsertCriteria: ElementRef;
    @ViewChild('ipFaiDetail', { static: false }) ipFaiDetail: ElementRef;
    @ViewChild('ipMachineModal', { static: false }) ipMachineModal: ElementRef;
    @ViewChild('ipCustomModal', { static: false }) ipCustomModal: ElementRef;
    @ViewChild('ipInspectionImageDiv', { static: false }) ipInspectionImageDiv: ElementRef;
    @ViewChild('instructionsMemoContainer', { static: false }) instructionsMemoContainer: DxHtmlEditorComponent;


    constructor ( public ipInspectInspectService: IpInspectInspectService, public ipinspectdomain:IpInspectDomain,ipInspectService: IpInspectService,
                  public ipTypeParamsDomain: IpTypeParamsDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService ) {
        super( 'ipInspectInspect', ipinspectdomain, ipInspectService, ipTypeParamsDomain, tipSharedService, notificationService );
    }

    ngOnInit(): void {
        this.ipInspectInspectionGridContainer = 'ipInspectInspectionGridContainer';
        this.ipInspectInspectionGridGenericName = 'ipInspectInspectionGridGenericName';
        this.ipFaiDetailGridContainer = 'ipFaiDetailGridContainer';
        this.ipToolUsageGridContainer = 'ipToolUsageGridContainer';
        this.RIToolListingGridContainer = this.enums.RI_TOOL_USAGE_GRID_CONTAINER;
        this.RIToolUsageGridGenericName = this.enums.RI_TOOL_USAGE_GRID_GENERIC_NAME;
        this.domain.selectedCriteria = {} as InspectionCriteriaDTO;
        this.domain.selectedRowIndex = 0;
        this.reqToolListingData = [];

        this.transparentImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        this.inspectionImage = this.transparentImage;
        this.zoom = 1;
        this.showInspectionText = true;
        this.validationData = null;
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSkillLevelValueSn = null;
        this.criteriaAccountabilityType = null;
        this.findFormLoaded = {};

        this.isReload = false;
        this.domain.setFlagChange( false );
        this.sfeRO = ( this.domain.locus === 'SFE' ? true : false );

        this.ipInspectInspectiongridCanEdit = this.canEditIP() && this.domain.inspectDetails && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F');

        // this.isRecordToolsHidden = true;
        this.ipToolUsageData = [];
        this.critRequiredTools = [];
        this.toolNumEntry = { "toolNum": "", "toolNumDesc": "", "toolBeingValidated": false }; //Tool entered on record tools dialog
        this.criteriaToolUsageData = []; //Dataset used by the record tools grid.
        this.focusId = "";


        if ( this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn &&
            this.domain.ipSelectRow && (this.domain.ipSelectRow.ipRecordPk == this.domain.inspectDetails.ipRec.ipRecordPk)) {
            this.inspectionData = this.domain.inspectDetails;
            this.ipToolUsageData = this.domain.inspectDetails.ipToolUsageData;
            this.critRequiredTools = lodash.cloneDeep(this.domain.inspectDetails.critRequiredTools);
            this.domain.setFlagChange( false );
            this.activate();
        } else {
            this.getData();
        }

        this.subscribeToEventQueueService(this.domain, "IP_RECORD_SAVE", (event) => {
            let rows = [];
            for (var i = 0; i < this.domain.ipInspectInspectionGridData.length; i++) {
                if (this.domain.ipInspectInspectionGridData[i].ipNumResultPk == this.domain.selectedCriteria.ipNumResultPk) {
                    rows.push(this.domain.ipInspectInspectionGridData[i]);
                }
                if (this.isInAutoAcceptMode) {
                    for (var j = 0 ; j < this.domain.ipInspectInspectionGridData.length ; j++) {
                        if (this.domain.ipInspectInspectionGridData[j].machineDataChanged) {
                            if (!rows.includes(this.domain.ipInspectInspectionGridData[j])) {
                                rows.push(this.domain.ipInspectInspectionGridData[j]);
                            }
                        }
                    }
                }
            }
            this.validateCriteria(rows).then( data => {
                $log.info("data: ", data);
                let  saveDefer = this.saveMultiRow( rows ,null);
                saveDefer.then( () => {
                    this.loadInspectionData();
                });
            }, reason => {
                $log.info("validateCriteria reason: ", reason);
                if (reason) {
                    this.tipSharedService.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        });


        this.subscribeToEventQueueService(this.domain, "IP_RECORD_CANCEL", (event) => {
            this.resetToOrig();
            this.isReload = true;
        });

        this.subscribeToEventQueueService(this.domain, "IP_RECORD_CHANGED", (event) => {
                this.unlockIP( false );
                this.domain.selectedRowIndex = -1;
                this.getData();
        });

        this.retrievalMethods = [
            {
                "Method": "Entry"
            },
            {
                "Method": "Formula"
            },
            {
                "Method": "Polling"
            },
            {
                "Method": "Static"
            },
            {
                "Method": "Text"
            }
        ];
        this.customDataCalcGridContainer = "ipInspectCustomDataCalcGridContainer";
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
        this.contractInstructions();
        this.loadFindings();
        this.loadActionCodes();
        this.isUpDownOrEnterKeyPressed = false;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
            this.attachmentBarSetup();
            this.getEditorConfigForIns();
            this.ipInspectInspectionGridHelper = new GridHelper(this.dataService,this.ipInspectInspectionGridContainer, this.ipInspectInspectionGridGenericName, this.dataGrid.getGridInstance());
            this.ipOperationToCommRelGridDataSource = new TipGridDataSource(
            this.domain.getOriginalInspectionGridDataList.bind(this.domain),
            this.domain.getCurrentInspectionGridDataList.bind(this.domain),
            this.domain.getSelectedCriteriaRecord.bind(this.domain),
            this.domain.getSelectedRowIndex.bind(this.domain),
            this.domain.setCurrentInspectionGridDataList.bind(this.domain),
            this.domain.setSelectedCriteriaRecord.bind(this.domain),
            this.domain.setSelectedRowIndex.bind(this.domain)
        );
        this.ipInspectInspectionGridConfig = this.getGridConfig( this.vari[0] );
    }

    activate () {
        // TODO: find syntax and usecase
        // $( "#ipInspectionImageDiv" ).draggable( {
        //     "handle": 'img',
        // } );
        //($(this.ipInspectionImageDiv) as any).draggable({ "handle": 'img' });

        this.restrictCriteriaOpForNotWaitingInsp = this.domain.inspectDetails.ipRec.inspStatus != 'W' && this.domain.inspectDetails.ipPwadmin.insertCriteria == 'F';

        this.ipInspectInspectiongridCanEdit = this.canEditIP() && this.domain.inspectDetails && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F');
        this.domain.ipInspectInspectionGridData = this.inspectionData.specificCriteriaDTOList;
        // $('#resultRemarks').attr('contenteditable', this.canEditIP() && !(this.domain.inspectDetails.ipRec.inspStatus == 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp == 'F'));
        this.ipFaiDetailGridData = [];
        //this.domain.selectedRowIndex = 0;
        this.ipType = this.inspectionData.ipTypeObj;
        this.setMeasurementFailed();
        //this.ipInspectInspectionGridConfig = this.getGridConfig( this.vari[0] );
        if (this.inspectionData.ipRec && this.inspectionData.ipRec.ipsn > 0) {
            if (this.canEditIP()) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.inspectionData.ipRec.ipsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            let warningMessage = this.getVariMessage(data.message);
                            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            //Only two fields are editable in screen
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                let warningMessage = this.generateRecordLockInfoMessage(data);
                                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.inspectionData.ipRec);
                        }
                    }
                });
            }
        }

        if (!this.canEditIP()) {
            this.setScreenViewOnly();
        }
    }

    cleanup ( eventType, transitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup(eventType, transitionInfo );
                doLogout = false;
                break;
            case "stateChange": {
                $log.info( "cleanup event: ", transitionInfo );
                if ( transitionInfo ) {
                    //Need to show warning when user wants to navigate to different screen without saving
                    if ( this.domain.getFlagChange() ) {
                       // this.goingToStateWithoutSaving = super.getGoingToState();
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        transitionInfo.preventDefault();
                        doLogout = false;
                        let rows = [];
                        for (var i = 0; i < this.domain.ipInspectInspectionGridData.length; i++) {
                            if (this.domain.ipInspectInspectionGridData[i].ipNumResultPk == this.domain.selectedCriteria.ipNumResultPk) {
                                rows.push(this.domain.ipInspectInspectionGridData[i]);
                            }
                        }
                        this.validateCriteria(rows).then(data => {
                            $log.info("data: ", data);
                            var saveDefer = this.saveMultiRow(rows,null);
                            saveDefer.then(() => {
                                this.changeState();
                            });
                        }, reason => {
                            $log.info("validateCriteria reason: ", reason);
                            if (reason) {
                                this.tipSharedService.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        });
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.changeState();
                            }
                        });
                        break;
                    }
                }
                super.cleanup(eventType, transitionInfo );
                let goingTo = transitionInfo.goingToState;//super.getGoingToState();
                $log.info( "goingtostate=", goingTo );
                if (this.inspectionData && this.inspectionData.ipRec && this.inspectionData.ipRec.ipsn > 0) {
                    this.unlockIP(null);
                    this.domain.lockedByOther = false;
                    this.notificationService.unsubscribe("IP" + this.inspectionData.ipRec.ipsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
            }
            case "tip:download":
                if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler", transitionInfo);
                break;
            case "tip:logout":
                super.cleanup(eventType, transitionInfo );
                this.unlockIP( true );
                if (this.inspectionData && this.inspectionData.ipRec && this.inspectionData.ipRec.ipsn > 0) {
                    this.notificationService.unsubscribe("IP" + this.inspectionData.ipRec.ipsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    changeState () {
        this.domain.setFlagChange( false );
        if ( this.goingToStateWithoutSaving ) {
            this.tipSharedService.uiRouter.stateService.go( this.goingToStateWithoutSaving, {} );
        }
    }

    doFocus () {
        if ( this.focusId ) {
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    getData () {
        if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk && !this.domain.getIsStateFromIpUIConfig() ) {
            this.getInspectionData().then( data => {
                $log.info( "getData: ", data );
                this.inspectionData = this.domain.inspectDetails;
                this.ipToolUsageData = this.domain.inspectDetails.ipToolUsageData;
                this.critRequiredTools = lodash.cloneDeep(this.domain.inspectDetails.critRequiredTools);
                this.activate();
                this.checkNcWorkFlowValidation();
            } );
        }
    }

    getGridConfig ( lang ) {
        let self = this;

        //let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig<InspectionSaveCritDTO>(this.ipInspectInspectionGridContainer);
        gridConfig.columns = this.ipInspectInspectService.getIpInspectInspectionColumns( lang, this.ipType, this.inspectionData.ipRec, this.domain.inspectDetails.ipPwadmin, this);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.ipInspectInspectiongridCanEdit,
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.sorting = {
            "mode": 'none'
        };
        //let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
        //     superCustomizeColumns( columns );
        //     if ( refreshColumnOnly ) {
        //         return;
        //     }
        //     $.each( columns, function ( index, col ) {
        //         if ( col.dataField === 'defectCode' ) {
        //             let defectCodeList = lodash.cloneDeep(this.inspectionData.defectCodeList);
        //             defectCodeList.push({ "defectCode": '' });
        //             col.lookup = {
        //                 "dataSource": function (options) {
        //                     return {
        //                         "store": defectCodeList
        //                     };
        //                 },
        //                 "valueExpr":   'defectCode',
        //                 "displayExpr": (item) => {
        //                     if (item) {
        //                         return item.defectCode + (item.defLongDesc ? " - " + item.defLongDesc : "");
        //                     }
        //                 }
        //             };
        //         }
        //         if ( col.dataField === 'serialNumber' ) {
        //             let serialList = lodash.cloneDeep(this.inspectionData.serialList);
        //             serialList.push({ "serialNum": '' });
        //             col.lookup = {
        //                 "dataSource": function (options) {
        //                     var dataSourceConfiguration = {
        //                         "store": serialList
        //                     };
        //                     return dataSourceConfiguration;
        //                 },
        //                 "valueExpr":   'serialNum',
        //                 "displayExpr": 'serialNum'
        //             };
        //         }
        //         if ( col.dataField === 'attribute' ) {
        //             col.lookup = {
        //                 "dataSource": [
        //                     { "key": 'PASS', "value": 'PASS' },
        //                     { "key": 'FAIL', "value": 'FAIL' },
        //                     { "key": '', "value": '' } ],
        //                 "valueExpr":   'key',
        //                 "displayExpr": 'value'
        //             };
        //         }
        //         if ( col.dataField === 'operationStatus' ) {
        //             let gOperationStatusList = lodash.cloneDeep(this.inspectionData.gOperationStatusList);
        //             gOperationStatusList.push({ "statusCode": '' });
        //             col.lookup = {
        //                 "dataSource": function (options) {
        //                     return {
        //                         "store": gOperationStatusList
        //                     };
        //                 },
        //                 "valueExpr":   'statusCode',
        //                 "displayExpr": 'statusCode'
        //             };
        //         }
        //         if (col.dataField === 'actionCode') {
        //             col.lookup = {
        //                 "dataSource": function (options) {
        //                     let dataSourceConfiguration = {
        //                         "store": this.actionList ? this.actionList : []
        //                     };
        //                     return dataSourceConfiguration;
        //                 },
        //                 "valueExpr":   'actionCode',
        //                 "displayExpr": 'actionCode'
        //             };
        //         }
        //         if (col.dataField === 'findingCode') {
        //             col.lookup = {
        //                 "dataSource": function (options) {
        //                     let dataSourceConfiguration = {
        //                         "store": this.findingList ? this.findingList : []
        //                     };
        //                     return dataSourceConfiguration;
        //                 },
        //                 "valueExpr":   'findingCode',
        //                 "displayExpr": 'findingCode'
        //             };
        //         }
        //     } );
        // };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
            if ( e.rowType == 'data' ) {
                if (  this.inspectionData && this.inspectionData.ipTypeObj && this.inspectionData.ipTypeObj.activateFaiButton && this.inspectionData.ipTypeObj.activateFaiButton == 'T' && e.data.faiComplete == 'T' ) {
                    $log.info( 'faiComplete', e );
                    $(e.rowElement).addClass('tip-yellow-background');
                }
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            // this.gridInstance = e.component;
            // var keys = sel.gridInstance.getSelectedRowKeys();
            // if (keys.length == 0 || this.domain.selectedRowIndex < 0) {
            //     this.domain.selectedRowIndex = (this.domain.selectedRowIndex && this.domain.selectedRowIndex > 0) ? this.domain.selectedRowIndex : 0;
            //     if (this.domain.selectedRowIndex >= this.domain.ipInspectInspectionGridData.length) {
            //         this.domain.selectedRowIndex = this.domain.ipInspectInspectionGridData.length > 0 ? 0 : -1;
            //     }
            //     if (this.domain.selectedRowIndex >= 0) {
            //         this.domain.selectedCriteria = this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex];
            //     } else {
            //         this.domain.selectedCriteria = null;
            //     }
            //     e.component.selectRowsByIndexes(this.domain.selectedRowIndex);
            // } else if (this.isReload) {
            //     this.domain.selectedCriteria = this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex];
            //     e.component.selectRows(keys, false);
            // } else {
            //     e.component.selectRows(keys, false);
            // }
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info( 'onContentReady', e );

            this.ipOperationToCommRelGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.ipOperationToCommRelGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            //this.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.tmpSelectedCriteria = e.component.getSelectedRowsData()[0];
            this.handleSelection(e.component.getSelectedRowsData());
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            let self = this;
            if (e.parentType == 'dataRow') {
                $log.info( 'onEditorPreparing', e );
                if (e.dataField == 'defectCode' && e.parentType == 'dataRow' && !(e.row.data.isMeasurementFailed || (e.row.data.measurementType == 'A' && e.row.data.attribute == 'FAIL'))) {
                    e.cancel = true;
                    return;
                }
                // if (e.dataField == 'operationStatus' && e.parentType == 'dataRow' && !(e.row.data.attribute || (e.row.data.measure !== null && e.row.data.measure !== undefined))) {
                //     e.cancel = true;
                //     return;
                // }
                if (e.dataField == 'passQty' && e.parentType == 'dataRow' && !(e.row.data.sampleSize > 1
                    && (e.row.data.measurementType == 'A' || (e.row.data.measurementType == 'V' && e.row.data.measurementRequired))
                    && this.countResultRows(e.row.data.pk) == 1)) {
                    e.cancel = true;
                    return;
                }
                if (e.dataField == 'failQty' && e.parentType == 'dataRow' && !(e.row.data.sampleSize > 1
                    && (e.row.data.measurementType == 'A' || (e.row.data.measurementType == 'V' && e.row.data.measurementRequired))
                    && this.countResultRows(e.row.data.pk) == 1)) {
                    e.cancel = true;
                    return;
                }
                if (e.dataField == "attribute" || e.dataField == "operationStatus" || e.dataField == "defectCode") {
                    e.editorOptions.onFocusIn = function (e1) {
                        if (!(e1.component.option("opened")) && !this.hasValidationFailed(e.row.data.critCode, e.row.data.pk)) {
                            e1.component.open();
                            if (!this.hasValidationPassed(e.row.data.critCode, e.row.data.pk) && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')) {
                                let params = {
                                    "value":       e.row.data.critCode,
                                    "valueSn":     e.row.data.pk,
                                    "valueType":   "ipCriteria",
                                    "modLinkFrom": "IP_RESULT",
                                    "module":      "IP"
                                };
                                this.validationData = e.row.data;
                                this.checkSkillValidation(params);
                            }
                        }
                    };
                } else if (e.dataField == "measure") {
                    e.editorOptions.onKeyDown = (args) => {
                        if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                            e.row.data.measure = parseFloat(args.event.target.value);
                            if (isNaN(e.row.data.measure)) {
                                e.row.data.measure = null;
                            }
                            this.dataModified();
                            this.calculatePassFailQty(e.row.data);
                            this.handleKeys(e, args);
                        }
                    };
                } else if (e.dataField == 'passQty' || e.dataField == 'failQty') {
                    e.editorOptions.onKeyDown = (args) => {
                        if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                            if (e.row.data.measurementType == 'V' && (this.ipType.alwPfEdAftMeas == 'P' || this.ipType.alwPfEdAftMeas == 'M')) {
                                this.isUpDownOrEnterKeyPressed = true;
                                this.showWarningForPassFail(e, this.convertToProperDecimalValue(args.event.target.value, 4), this, e.dataField );
                                args.event.preventDefault();
                                args.event.stopPropagation();
                            } else {
                                e.row.data[e.dataField] = this.convertToProperDecimalValue(args.event.target.value, 4);
                                this.dataModified();
                                for (let c = 0; c < this.domain.ipInspectInspectionGridData.length; c++) {
                                    if (this.domain.ipInspectInspectionGridData[c].pk == e.row.data.pk) {
                                        this.criteriaStatusUpdate(this.domain.ipInspectInspectionGridData[c]);
                                        this.attributeUpdate(this.domain.ipInspectInspectionGridData[c]);
                                    }
                                }
                                this.handleKeys(e, args);
                            }
                        }
                    };
                } else if (e.dataField === 'actionCode') {
                    let selectedFinding = this.findingList.filter( item => {
                        return item.findingCode === this.domain.selectedCriteria.findingCode;
                    });
                    e.editorOptions.dataSource = {
                        "store":  this.actionList,
                        "filter": e.row.data.findingCode ? (selectedFinding[0].isReplacementFinding === "T" ?
                            [ [ "isReplacementAction", "=", "T" ] ] : null) : (e.row.data.findingCode === "" ?
                            [ [ "isReplacementAction", "<>", "F" ], "and", [ "isReplacementAction", "<>", "T" ] ] :
                            [ [ "isReplacementAction", "=", "F" ], "and", [ "isReplacementAction", "=", "T" ] ])
                    };
                }
                e.editorOptions.onValueChanged = function (args) {
                    if (this.hasValidationPassed(e.row.data.critCode, e.row.data.pk)) {
                        if ( e.dataField == "serialNumber" ) {
                            $log.info( 'onValueChanged', args );
                            if (this.checkPieceSerialCombo(args.value, e.row.data.piece, e.row.data.critCode, e.row.data.critType)) {
                                e.row.data.serialNumber = args.value;
                                this.setHasChanged();
                                this.dataModified();
                            }
                        }

                        if ( e.dataField == "piece" ) {
                            $log.info( 'onValueChanged', args );
                            if (this.checkPieceSerialCombo(e.row.data.serialNumber, args.value, e.row.data.critCode, e.row.data.critType)) {
                                e.row.data.piece = args.value;
                                this.setHasChanged();
                                this.dataModified();
                                for (let row of this.domain.ipInspectInspectionGridData) {
                                    this.calculatePassFailQty(row);
                                }
                            }
                        }

                        if ( e.dataField == "measure" ) {
                            $log.info( 'onValueChanged', args );
                            if ( e.row.data.measurementType === 'A' ) {
                                e.cancel = true;
                            }
                            e.row.data.measure = args.value !== '' ? args.value : null;
                            this.setHasChanged();
                            this.dataModified();
                            this.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "attribute" ) {
                            $log.info( 'onValueChanged', args );
                            if ( e.row.data.measurementType === 'V' ) {
                                e.cancel = true;
                            }
                            e.row.data.attribute = args.value;
                            if ( args.value != args.previousValue ) {
                                this.setHasChanged();
                                this.dataModified();
                            }
                            this.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "dateCapture" ) {
                            $log.info( 'onValueChanged', args );
                            if ( e.row.data.measurementType != 'V' || e.row.data.toleranceType != 'K' ) {
                                e.cancel = true;
                            }
                            e.row.data.dateCapture = args.value;
                            if ( args.value != args.previousValue ) {
                                this.setHasChanged();
                                this.dataModified();
                            }
                            this.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "dataCollection" ) {
                            $log.info( 'onValueChanged', args );
                            if ( e.row.data.measurementType != 'V' || e.row.data.toleranceType != 'A' ) {
                                e.cancel = true;
                            }
                            e.row.data.dataCollection = args.value;
                            if ( args.value != args.previousValue ) {
                                this.setHasChanged();
                                this.dataModified();
                            }
                            this.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "passQty" ) {
                            if (e.row.data.measurementType == "V") {
                                if (!this.isUpDownOrEnterKeyPressed) {
                                    this.showWarningForPassFail(e, this.convertToProperDecimalValue(args.event.target.value, 4), self, "passQty");
                                }
                            } else {
                                this.updateValue(e, this.convertToProperDecimalValue(args.event.target.value, 4), self, "passQty");
                            }
                        }
                        if ( e.dataField == "failQty" ) {
                            if (e.row.data.measurementType == "V") {
                                if (!this.isUpDownOrEnterKeyPressed) {
                                    this.showWarningForPassFail(e, this.convertToProperDecimalValue(args.event.target.value, 4), self, "failQty");
                                }
                            } else {
                                this.updateValue(e, this.convertToProperDecimalValue(args.event.target.value, 4), self, "failQty");
                            }
                        }
                        if ( e.dataField == "operationStatus" ) {
                            $log.info( 'onValueChanged', args );
                            e.row.data.operationStatus = args.value;
                            this.dataModified();
                            this.setHasChanged();
                            for ( let i = 0; i < this.domain.ipInspectInspectionGridData.length; i++ ) {
                                if ( this.domain.ipInspectInspectionGridData[i].pk == e.row.data.pk ) {
                                    this.domain.ipInspectInspectionGridData[i].operationStatus = args.value;
                                }
                            }
                        }
                        if ( e.dataField == "defectCode" ) {
                            $log.info( 'onValueChanged', args );
                            e.row.data.defectCode = args.value;
                            this.dataModified();
                            this.setHasChanged();
                            for ( let i = 0; i < this.domain.ipInspectInspectionGridData.length; i++ ) {
                                if ( this.domain.ipInspectInspectionGridData[i].pk == e.row.data.pk ) {
                                    this.domain.ipInspectInspectionGridData[i].defectCode = args.value;
                                }
                            }
                        }
                        if (e.dataField == "faiComplete") {
                            $log.info('onValueChanged', args);
                            if (e.component.hasEditData()) {
                                e.component.saveEditData();
                            }
                            for (let c = 0; c < this.domain.ipInspectInspectionGridData.length; c++) {
                                if (this.domain.ipInspectInspectionGridData[c].ipNumResultPk == e.row.data.ipNumResultPk) {
                                    this.domain.selectedCriteria = lodash.cloneDeep(this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex]);
                                    e.component.selectRowsByIndexes([c]);
                                    this.domain.selectedRowIndex = c;
                                    break;
                                }
                            }
                            e.row.data.faiComplete = args.value ? 'T' : 'F';
                            for ( let i = 0; i < this.domain.ipInspectInspectionGridData.length; i++ ) {
                                if ( this.domain.ipInspectInspectionGridData[i].ipNumResultPk == e.row.data.ipNumResultPk ) {
                                    this.domain.ipInspectInspectionGridData[i].defectCode = args.value;
                                }
                            }
                            this.dataModified();
                            this.setHasChanged();
                        }
                        if (e.dataField == "actionCode") {
                            $log.info('onValueChanged', args);
                            e.row.data.actionCode = args.value;
                            this.dataModified();
                            this.setHasChanged();
                        }
                        if (e.dataField == "findingCode") {
                            $log.info('onValueChanged', args);
                            e.row.data.findingCode = args.value;
                            e.row.data.actionCode = null;
                            this.setHasChanged();
                        }
                    } else {
                        if (!this.hasValidationPassed(e.row.data.critCode, e.row.data.pk) && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')) {
                            let params = {
                                "value":       e.row.data.critCode,
                                "valueSn":     e.row.data.pk,
                                "valueType":   "ipCriteria",
                                "modLinkFrom": "IP_RESULT",
                                "module":      "IP"
                            };
                            this.validationData = e.row.data;
                            this.checkSkillValidation(params);
                        }
                    }
                };
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            if (this.hasValidationFailed(e.data.critCode, e.data.pk)) {
                e.cancel = true;
            } else if ( e.column.dataField == "measure" ) {
                if ( e.data.measurementType === 'A' ) {
                    e.cancel = true;
                }
                if (e.data.measurementType === 'V' && (e.data.toleranceType === 'C' || e.data.toleranceType == 'A' || e.data.toleranceType == 'K')) {
                    e.cancel = true;
                }
            } else if ( e.column.dataField == "attribute" ) {
                if ( e.data.measurementType === 'V' ) {
                    e.cancel = true;
                }
            } else if ( e.column.dataField == 'dataCollection' ) {
                if (e.data.measurementType != 'V' || e.data.toleranceType != 'A') {
                    e.cancel = true;
                }
            } else if ( e.column.dataField == 'dateCapture' ) {
                if (e.data.measurementType != 'V' || e.data.toleranceType != 'K') {
                    e.cancel = true;
                }
            } else if (e.column.dataField === 'passQty' || e.column.dataField === 'failQty') {
                let overrideNoEdit = false;
                if (this.userData.consolidatedSecurityGroup.allowIpUseCriteriaStatus == 'T') {
                    let statusCode = e.data.operationStatus;
                    let opStatus = this.inspectionData.gOperationStatusList.find( item => {
                        return item.statusCode == statusCode;
                    });
                    if ( opStatus && opStatus.suppressCriteriaMeasureIp == 'T') {
                        overrideNoEdit = true;
                    }
                }
                // 42913 - This condition preventing user to enter Pass/Fail Qty for serialize IP
                // if (this.inspectionData.ipRec.isSerialized == 'T' && !overrideNoEdit) {
                //     e.cancel = true;
                // }
                if (((e.data.measurementType === 'V' && !e.data.measurementRequired)
                    || (e.data.measurementType === 'A' && (this.countResultRows(e.data.pk) != 1)))
                    && !overrideNoEdit) {
                    e.cancel = true;
                }
            }
            // this.timeout(() => {
            //     e.component.selectRows([ e.data ], false);
            // }, 100);
            if (e.column.dataField != 'faiComplete') {
                if (e.cancel != true) {
                    if (e.component.hasEditData()) {
                        e.component.saveEditData();
                    }
                    if (!this.hasValidationPassed(e.data.critCode, e.data.pk)) {
                        if (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F') {
                            let params = {
                                "value":       e.data.critCode,
                                "valueSn":     e.data.pk,
                                "valueType":   "ipCriteria",
                                "modLinkFrom": "IP_RESULT",
                                "module":      "IP"
                            };
                            this.validationData = e.data;
                            this.checkSkillValidation(params);
                        }
                    }
                }
            }
        };
        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            e.component.selectRowsByIndexes( [e.rowIndex ]);
        };
        gridConfig.onRowUpdating = (e) => {
            $log.info( 'onRowUpdated', e );
        };
        gridConfig.onRowUpdated = ( e ) => {
            $log.info( 'onRowUpdated', e );
            this.dataModified();
        };
        gridConfig.onRowRemoved = (e) => {
            for (let row of this.domain.ipInspectInspectionGridData) {
                this.calculatePassFailQty(row);
            }
            e.component.refresh();
            e.component.repaint();
        };
        gridConfig.stateStoring = this.ipInspectInspectionGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ipInspectInspectionGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow(){
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.selectedCriteria], false );
    }

    countResultRows(pk) {
        let count = 0;
        let self = this;
        for (let i = 0; i < this.domain.ipInspectInspectionGridData.length; i++) {
            if (this.domain.ipInspectInspectionGridData[i].pk == pk) {
                count++;
            }
        }
        return count;
    }

    handleSelection (data) {
        $log.info("handleSelection: ", data);
        let selectedRowsData = data;
        if (this.isViewOnly) {
            this.domain.selectedCriteria = selectedRowsData[0];
            this.loadInspectionData();
        } else if (this.reqSerialMeasurement() && this.domain.getFlagChange() == false && selectedRowsData.length > 0) {
            let currentRow = this.domain.ipInspectInspectionGridData.indexOf(selectedRowsData[0]);
            if (currentRow != -1) {
                //$( "#instructionsMemo" ).html( this.domain.selectedCriteria.instructions );
                this.validatedCriteria = false;

                if (!this.hasValidationPassed(selectedRowsData[0].critCode, selectedRowsData[0].pk) && !this.isReload && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')) {
                    let params = {
                        "value":       selectedRowsData[0].critCode,
                        "valueSn":     selectedRowsData[0].pk,
                        "valueType":   "ipCriteria",
                        "modLinkFrom": "IP_RESULT",
                        "module":      "IP"
                    };
                    this.validationData = selectedRowsData[0];
                    this.checkSkillValidation(params);
                }
                this.domain.selectedCriteria = this.domain.ipInspectInspectionGridData[currentRow];
                this.domain.selectedRowIndex = currentRow;
                this.loadInspectionData();
            }
        } else if (selectedRowsData.length > 0) {
            // dxdatagrid.selectRowsByIndexes(this.domain.selectedRowIndex);
            let futureRowIndex = this.domain.ipInspectInspectionGridData.indexOf(selectedRowsData[0]);
            if (futureRowIndex != this.domain.selectedRowIndex) {
                if (this.domain.selectedCriteria.ipNumResultPk != this.domain.ipInspectInspectionGridData[futureRowIndex].ipNumResultPk) {
                    let rows = [];
                    for (var i = 0; i < this.domain.ipInspectInspectionGridData.length; i++) {
                        if (this.domain.ipInspectInspectionGridData[i].ipNumResultPk == this.domain.selectedCriteria.ipNumResultPk) {
                            rows.push(this.domain.ipInspectInspectionGridData[i]);
                        }
                    }
                    this.validateCriteria(rows).then(data => {
                        $log.info("data: ", data);
                        this.saveMultiRow(rows, null).then(() => {
                            let currentRow = this.domain.ipInspectInspectionGridData.indexOf(selectedRowsData[0]);
                            this.domain.selectedCriteria = this.domain.ipInspectInspectionGridData[currentRow];
                            //$( "#instructionsMemo" ).html( this.domain.selectedCriteria.instructions );
                            this.domain.selectedRowIndex = currentRow;
                            // dxdatagrid.selectRowsByIndexes(this.domain.selectedRowIndex);
                            this.loadInspectionData();
                            this.validatedCriteria = false;
                            if (!this.hasValidationPassed(selectedRowsData[0].critCode, selectedRowsData[0].pk) && !this.isReload && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')) {
                                // Begin newly added code
                                let params = {
                                    "value":       selectedRowsData[0].critCode,
                                    "valueSn":     selectedRowsData[0].pk,
                                    "valueType":   "ipCriteria",
                                    "modLinkFrom": "IP_RESULT",
                                    "module":      "IP"
                                };
                                this.validationData = selectedRowsData[0];
                                this.checkSkillValidation(params);
                                // End newly added code
                            }
                        });
                    }, reason => {
                        $log.info("validateCriteria reason: ", reason);
                        if (reason) {
                            this.tipSharedService.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    });
                } else {
                    this.validateSingleRow(this.domain.selectedCriteria).then(data => {
                        $log.info("data: ", data);
                        let currentRow = this.domain.ipInspectInspectionGridData.indexOf(selectedRowsData[0]);
                        this.domain.selectedCriteria = this.domain.ipInspectInspectionGridData[currentRow];
                        this.domain.selectedRowIndex = currentRow;
                        // dxdatagrid.selectRowsByIndexes(this.domain.selectedRowIndex);
                        this.validatedCriteria = false;
                        // if (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F') {
                        //     let params = {
                        //         "value":     selectedRowsData[0].critCode,
                        //         "valueSn":   selectedRowsData[0].pk,
                        //         "valueType": "ipCriteria"
                        //     };
                        //     this.validationData = selectedRowsData[0];
                        //     this.checkSkillValidation(params);
                        // }
                        this.loadInspectionData();
                    }, reason => {
                        $log.info("validateSingleRow reason: ", reason);
                        if (reason) {
                            this.tipSharedService.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    });
                }
            } else {
                this.loadInspectionData();
            }
        }
        if (selectedRowsData && selectedRowsData.length > 0 && selectedRowsData[0]) {
            this.criteriaAccountabilityType = selectedRowsData[0].accountability;
            this.loadInspectionData();
            //this.calculatePassFailQty(selectedRowsData[0]);
        }
        this.isReload = false;
    }

    checkPieceSerialCombo(serialNumber, piece, critCode, critType) {
        let result = true;
        if (this.inspectionData.ipRec.isSerialized === "T") {
            for (var i = 0; i < this.domain.ipInspectInspectionGridData.length; i++) {
                if (this.domain.ipInspectInspectionGridData[i].piece == piece && this.domain.ipInspectInspectionGridData[i].piece != null
                    && this.domain.ipInspectInspectionGridData[i].piece != "" && this.domain.ipInspectInspectionGridData[i].critCode == critCode
                    && this.domain.ipInspectInspectionGridData[i].serialNumber == serialNumber && this.domain.ipInspectInspectionGridData[i].serialNumber != ""
                    && this.domain.ipInspectInspectionGridData[i].serialNumber != null && this.domain.selectedRowIndex != i && critType != "X" && critType != "I"
                    && this.domain.ipInspectInspectionGridData[i].critType != "X" && this.domain.ipInspectInspectionGridData[i].critType != "I") {
                    result = false;
                    this.domain.ipInspectInspectionGridData[i].serialNumber = "";
                    let message = this.vari[0].DUPLICATE_SN_PIECE_COMBO;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
                if (this.domain.ipInspectInspectionGridData[i].piece == piece && this.domain.ipInspectInspectionGridData[i].piece != ""
                    && this.domain.ipInspectInspectionGridData[i].piece != null && piece != "" && piece != null
                    && this.domain.ipInspectInspectionGridData[i].serialNumber != serialNumber && this.domain.ipInspectInspectionGridData[i].serialNumber != ""
                    && this.domain.ipInspectInspectionGridData[i].serialNumber != null  && serialNumber != "" && serialNumber != null && this.domain.selectedRowIndex != i) {
                    result = false;
                    let message = this.vari[0].INVALID_SN_PIECE_COMBO;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
            }
        }
        return result;
    }

    skillValidationDone(validation, overrideComments, attachmentGrp, whoApproved) {
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSKillLevelValueSn = null;
        this.validatedCriteria = validation;
        let key = `${this.validationData.critCode}:${this.validationData.pk}`;
        let mapEntry = {
            "critCode":  this.validationData.critCode,
            "pk":        this.validationData.pk,
            "validated": this.validatedCriteria
        };
        this.domain.validationMap.set(key, mapEntry);
        if (validation) {
            getGridInstance(this.ipInspectInspectionGridContainer).selectRows([ this.validationData ], false);
            this.validationData.hasBeenOverridden = this.validationData.skillLevel ? (whoApproved ? true : false) : false;   //Set to true only if criteria require skill level
            if (this.validationData.hasBeenOverridden) {
                for (let i = 0; i < this.domain.ipInspectInspectionGridData.length; i++) {
                    if (this.domain.ipInspectInspectionGridData[i].pk == this.validationData.pk) {
                        this.domain.ipInspectInspectionGridData[i].hasBeenOverridden = true;
                        this.domain.ipInspectInspectionGridData[i].overrideComments = overrideComments;
                        this.domain.ipInspectInspectionGridData[i].overrideAttachmentGrp = attachmentGrp;
                        this.domain.ipInspectInspectionGridData[i].whoApprovedOverride =  whoApproved;
                    }
                }
            }
        }
        this.attachmentBarSetup();
    }

    checkSkillValidation(params) {
        if (!this.validatingSkillLevel || params.value != this.validatingSkillLevelValue || params.valueSn != this.validatingSkillLevelValueSn) {
            this.validatingSkillLevel = true;
            this.validatingSkillLevelValue = params.value;
            this.validatingSkillLevelValueSn = params.valueSn;
            params.screenIsViewOnly = this.domain.IPAccess != 'E';
            this.findFormLoaded.skillValidation = true;
            checkSkillValidation(this, params);

        }
    }

    hasTriedValidation (critCode, pk) {
        return this.domain.validationMap.has(`${critCode}:${pk}`);
    }

    hasValidationPassed (critCode, pk) {
        let entry = this.domain.validationMap.get(`${critCode}:${pk}`);
        if (entry) {
            return entry.validated;
        } else {
            return false;
        }
    }

    hasValidationFailed (critCode, pk) {
        let entry = this.domain.validationMap.get(`${critCode}:${pk}`);
        if (entry) {
            return !entry.validated;
        } else {
            return false;
        }
    }

    criteriaStatusUpdate ( row ) {
        if (!row.operationStatus) {
            if (row.failQty > 0) {
                row.operationStatus = this.ipType.dfltCritStatusOnFail ? this.ipType.dfltCritStatusOnFail : this.ipType.dfltCritStatus;
            } else if (row.failQty < 1 && row.passQty > 0) {
                row.operationStatus = this.ipType.dfltCritStatusOnPass ? this.ipType.dfltCritStatusOnPass : this.ipType.dfltCritStatus;
            }
        } else if (row.operationStatus == this.ipType.dfltCritStatusOnFail && row.failQty < 1 && row.passQty > 0) {
            row.operationStatus = this.ipType.dfltCritStatusOnPass ? this.ipType.dfltCritStatusOnPass : this.ipType.dfltCritStatus;
        } else if ((row.operationStatus == this.ipType.dfltCritStatusOnPass || row.operationStatus == this.ipType.dfltCritStatus) && row.failQty > 0) {
            row.operationStatus = this.ipType.dfltCritStatusOnFail ? this.ipType.dfltCritStatusOnFail : this.ipType.dfltCritStatus;
        } else if ((row.operationStatus == this.ipType.dfltCritStatusOnFail || row.operationStatus == this.ipType.dfltCritStatusOnPass || row.operationStatus == this.ipType.dfltCritStatus) && row.failQty == 0 && row.passQty == 0) {
            //The Application shall remove the "Default Criteria Status for Pass Quantity" Criteria Status from the criteria rows  if the Pass qty is edited and the after value = '0'
            row.operationStatus = "";
        }
    }

    criteriaStatusUpdateForCustomData ( rowData ) {
        if ( rowData.failQty > 0 ) {
            rowData.operationStatus = this.ipType.dfltCritStatusOnFail ? this.ipType.dfltCritStatusOnFail : this.ipType.dfltCritStatus;
        } else if ( rowData.failQty < 1 && rowData.passQty > 0 ) {
            rowData.operationStatus = this.ipType.dfltCritStatusOnPass ? this.ipType.dfltCritStatusOnPass : this.ipType.dfltCritStatus;
        } else if ( rowData.failQty == 0 && rowData.passQty == 0 ) {
            rowData.operationStatus = "";
        }
    }

    attributeUpdate (row) {
        if ( row.sampleSize > 1 && this.countResultRows(row.pk) == 1 ) {
            if (row.failQty && row.failQty > 0) {
                row.attribute = 'FAIL';
            } else if (row.passQty && row.passQty > 0) {
                row.attribute = 'PASS';
            } else {
                row.attribute = null;
            }
        }
    }

    reqSerialMeasurement () {
        var canContinue = true;
        if ( this.inspectionData.ipRec.isSerialized == 'T' && this.ipType.requireSerialMeasurements == 'T' ) {
            if ( this.domain.selectedCriteria.serialNumber === 'undefined' || this.domain.selectedCriteria.serialNumber == null ) {
                if ( this.domain.selectedCriteria.measure ) {
                    canContinue = false;
                    let message = this.vari[0].ENTER_SERIAL_FOR_VARIABLE_CRITERIA;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }

        return canContinue;
    }

    //on rowChange with same criteria
    validateSingleRow (rows) {
        let plist = [];
        // let p = this.measurementsValidation( this, rows );
        // plist.push(p);
        // p = this.duplicateSnCheckValidation( this );
        // plist.push(p);
        return Promise.all(plist);
    }

    //save on change criteria. Validates all rows for criteria
    validateCriteria (rows) {
        let plist = [];
        let p = this.forceDefectValidation( this, rows );
        plist.push(p);
        p = this.requireTextValidation( this.ipType, rows );
        plist.push(p);
        // p = this.requirePassFailValidation( this, rows );
        // plist.push(p);
        // p = this.measurementsValidation( this, rows );
        // plist.push(p);
        p = this.duplicateSnCheckValidation( this );
        plist.push(p);
        p = this.validatePassFailQty(rows);
        plist.push(p);
        return Promise.all(plist);
    }

    validatePassFailQty(rows) {
        if (rows) {
            // reference: RI validateCriteria logic in server
            const criteriaGroup = lodash.groupBy(rows, (criteria) => lodash.join([ criteria.critSN, criteria.originatingBusinessUnit, criteria.critCode ], '#'));
            const ipInspectInspectWarningData: string[] = lodash
                .values(criteriaGroup)
                .filter(sameCriteriaRows => this.doesCriteriaListExceedLotQty(sameCriteriaRows))
                .map(sameCriteriaRows => sameCriteriaRows[0].critCode);
            if (ipInspectInspectWarningData.length) {
                const message = this.getVariMessage("PASS_FAIL_QTY_GREATER_THAN_LOT_QTY").replace("%1%", ipInspectInspectWarningData.join());
                return Promise.reject(message);
            }
        }
        return Promise.resolve();
    }

    doesCriteriaListExceedLotQty(criteriaList) {
        if (criteriaList && criteriaList.length) {
            const firstCriteria = criteriaList[0];
            let numberRowsPerPiece = lodash.get(firstCriteria, "numberRowsPerPiece", 1);
            if (numberRowsPerPiece < 0) {
                numberRowsPerPiece = 1;
            }
            const lotQty = numberRowsPerPiece * lodash.get(this, "inspectionData.ipRec.lotQty", 0);
            const totalQty = criteriaList
                .filter(criteria => criteria.critType != 'X')
                .map(criteria => this.getTotalQtyOfCriteriaRow(criteria))
                .reduce((total, current) => total + current, 0);

            return firstCriteria.critType != 'X' && totalQty > lotQty;
        }
        return false;
    }

    getTotalQtyOfCriteriaRow(criteria) {
        if (criteria && this.countResultRows(criteria.pk) == 1) {
            return lodash.get(criteria, "passQty", 0) + lodash.get(criteria, "failQty", 0);
        }
        // followed logic in validateCriteriaList for RI
        // if fail then increase fail qty otherwise increase passQty, to sum up always increase total qty by 1
        return 1;
    }

    forceDefectValidation (self, rows) {
        //Force Defect Code For Failed Criteria
        return new Promise( ( resolve, reject ) => {
            if ( this.ipType.frcDefectCodeFailCrit == "M" || this.ipType.frcDefectCodeFailCrit == "P" ) {
                this.ipInspectInspectWarningData = [];

                for ( var i = 0; i < rows.length; i++) {
                    if ( rows[i].operationStatus == 'FAIL' && rows[i].defectCode == null ) {
                        this.ipInspectInspectWarningData = rows[i].critCode;
                    }
                }

                if ( this.ipInspectInspectWarningData.length > 0 && this.ipType.frcDefectCodeFailCrit == "M" ) {
                    let message = this.vari[0].ENTER_DEFECT_ON_FAILED_CRITERIA.replace( "%1%", this.ipInspectInspectWarningData );
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            resolve( true );
                        } else {
                            reject( "" );
                        }
                    });
                } else if ( this.ipInspectInspectWarningData.length > 0 && this.ipType.frcDefectCodeFailCrit == "P" ) {
                    let message = this.vari[0].DEFECT_CODE_HAS_NOT_BEEN_ENTERED_ON_THE_FAILED_CRITERIA.replace( "%1%", this.ipInspectInspectWarningData );
                    reject( message );
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        });
    }

    requirePassFailValidation (self, rows) {
        //Require Pass or Fail Total to be Greater than or equal to the Recommended Sample Size
        return new Promise( ( resolve, reject ) => {
            if ( this.ipType.reqPassFail == "M" || this.ipType.reqPassFail == "P" ) {
                this.ipInspectInspectWarningData = [];

                for ( var i = 0; i < rows.length; i++) {
                    if ( ( rows[i].passQty + rows[i].failQty ) < rows[i].sampleSize ) {
                        this.ipInspectInspectWarningData = rows[i].critCode;
                    }
                }

                if ( this.ipInspectInspectWarningData.length > 0 && this.ipType.reqPassFail == "M" ) {
                    let message = this.vari[0].PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE_CONTINUE.replace( "%1%", this.ipInspectInspectWarningData );
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            resolve( true );
                        } else {
                            reject("");
                        }
                    });
                } else if ( this.ipInspectInspectWarningData.length > 0 && this.ipType.reqPassFail == "P" ) {
                    let message = this.vari[0].PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE.replace( "%1%", this.ipInspectInspectWarningData );
                    reject( message );
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        });
    }

    measurementsValidation (self, rows) {
        //Suppress required Criteria Measurements when used
        return new Promise( ( resolve, reject ) => {
            this.ipInspectInspectWarningData = [];

            for ( var i = 0; i < rows.length; i++) {
                if ( rows[i].measurementRequired == true ) {
                    if ( rows[i].measure == '' || rows[i].measure == null ) {
                        this.ipInspectInspectWarningData = rows[i].critCode;
                    }
                }
            }

            if ( this.ipInspectInspectWarningData.length > 0 ) {
                let message = this.vari[0].MEASUREMENT_REQUIRED.replace( "%1%", this.ipInspectInspectWarningData );
                reject( message );
            } else {
                resolve( true );
            }
        });
    }

    duplicateSnCheckValidation (self) {
        //Duplicate SN Check on Crit
        return new Promise( ( resolve, reject ) => {
            this.ipInspectInspectWarningData = [];
            if ( this.inspectionData.ipRec.isSerialized == 'T' ) {
                if ( this.domain.ipInspectInspectionGridData.length > 2 ) {
                    for ( let i = 0; i <= this.domain.ipInspectInspectionGridData.length - 1; i++ ) {
                        for ( let a = 1; a <= this.domain.ipInspectInspectionGridData.length - 1; a++ ) {
                            if ( this.domain.ipInspectInspectionGridData[i].pk == this.domain.ipInspectInspectionGridData[a].pk && i != a) {
                                if ( this.domain.ipInspectInspectionGridData[i].serialNumber && this.domain.ipInspectInspectionGridData[a].serialNumber && this.domain.ipInspectInspectionGridData[i].serialNumber == this.domain.ipInspectInspectionGridData[a].serialNumber && this.domain.ipInspectInspectionGridData[i].piece != this.domain.ipInspectInspectionGridData[a].piece ) {
                                    this.ipInspectInspectWarningData.push( this.domain.ipInspectInspectionGridData[i].serialNumber );
                                }
                            }
                        }
                    }
                }
            }
            var warningmess = [];
            $.each( this.ipInspectInspectWarningData, function ( j, col ) {
                if ( $.inArray( col, warningmess ) === -1 ) {
                    warningmess.push( col );
                }
            } );
            this.ipInspectInspectWarningData = warningmess;
            if ( this.ipInspectInspectWarningData.length > 0 ) {
                let message = this.vari[0].SERIAL_NUMBER_RECORDED_ON_CRITERIA_WITH_DIFFERENT_PIECE_NUMBER.replace( "%1%", this.ipInspectInspectWarningData );
                reject( message );
            } else {
                resolve( true );
            }
        });
    }

    faiDetailOpen () {
        //angular.element( '#ipFaiDetail' ).modal( 'show' );
        ($(this.ipFaiDetail.nativeElement) as any).modal('show');
        this.ipFaiDetailGridConfig = this.getFaiGridConfig( this.vari[0] );
        this.getFaiDetailList();
    }

    getFaiDetailList () {
        let params = {
            "ipsn":         this.inspectionData.ipRec.ipsn,
            "businessUnit": this.userData.businessUnit
        };
        let self = this;
        this.ipInspectInspectService.getIpFaiDetailList( params ).subscribe( data =>{
            if ( data.message ) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ipFaiDetailGridData = data.faiDetailList;
            }
        } );
    }

    getFaiTextArea ( selectedRow ) {
        this.faiAttachSettings.attachmentGrp = selectedRow.data.faiScopeAttachGrp;

        let params = {
            "moduleType":   'IP',
            "rStatus":      'A',
            "mtsn":         selectedRow.data.faiScopeMtsn,
            "businessUnit": this.userData.businessUnit
        };

        this.ipInspectInspectService.getIpMemoText( params ).subscribe( data =>{
            if ( data.message ) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.faiTextArea = data.text;
            }
        } );
    }

    getFaiGridConfig ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig<IpFirstReceipt>(this.ipFaiDetailGridContainer)
        gridConfig.columns = this.ipInspectInspectService.getIpFaiColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.paging = {
            "pageSize": 5
        };
        gridConfig.height = 200;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getFaiTextArea( e );
            }
        };
        return gridConfig;
    }

    attachmentBarSetup () {
        this.faiAttachSettings = {
            "isViewOnly":          !(this.canEditIP() && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')),
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.resultRemarksAttachSettings = {
            "isViewOnly":          !(this.canEditIP() && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')),
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.selectedCriteria ? this.domain.selectedCriteria.resultAttachmentGrp : 0,
            "viewingDoc":          false
        };
        this.instructionEditAttachSettings = {
            "isViewOnly":          !(this.canEditIP() && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')),
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.faiAttachSettings );
        this.setupAttachBars( this.instructionAttachSettings );
        this.setupAttachBars( this.resultRemarksAttachSettings );
        this.setupAttachBars( this.instructionEditAttachSettings );
        this.domain.allAttachmentBarSettings = [
            this.faiAttachSettings,
            this.instructionAttachSettings,
            this.resultRemarksAttachSettings,
            this.instructionEditAttachSettings
        ];
    }

    zoomIn () {
        this.zoom++;
        $( '#ipImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOut () {
        if ( this.zoom > 0 ) {
            this.zoom--;
            $( '#ipImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
        }
    }

    loadInspectionData () {
        $log.info("loadInspectionData");
        this.zoom = 1;
        this.loadMemoTexts();
        this.resultRemarksAttachSettings.attachmentGrp = this.domain.selectedCriteria.resultAttachmentGrp;
        this.instructionAttachSettings.attachmentGrp = this.domain.selectedCriteria.attachmentGrp;
        if ( this.domain.selectedCriteria.attachment != null ) {
            this.inspectionImage = this.domain.selectedCriteria.attachment;
        } else {
            this.inspectionImage = this.transparentImage;
        }
        this.tryAutoExpandInstructions();
    }

    openInsertCriteria () {
        this.insertCriteriaObj = [];
        this.updateBlankCriteria = false;
        this.insertCriteriaObj.isBlankInstRevised = false;
        this.insertCriteriaObj.blankInstAttachRevised = false;
        //angular.element( "#ipInsertCriteria" ).modal( "show" );
        ($(this.ipInsertCriteria.nativeElement) as any).modal('show');
    }

    insertCriteriaType ( common ) {
        this.insertCriteriaObj = [];
        if ( common == true ) {
            this.insertCriteriaObj.insertCommon = true;
        } else {
            this.insertCriteriaObj.insertBlank = true;
        }
    }

    changedBlankInstText() {
        this.updateBlankCriteria = true;
        this.insertCriteriaObj.isBlankInstRevised = true;
    }

    saveEditInstructionsAttachments(attachmentGrp) {
        this.updateBlankCriteria = true;
        this.insertCriteriaObj.blankInstAttachRevised = true;
        this.insertCriteriaObj.attachmentGrp = attachmentGrp;
    }

    insertCriteriaDone () {
        if ( this.insertCriteriaObj.commonCriteria) {
            //this.insertCriteriaObj.commonCriteria.isNewCriteriaRow = true;
            //this.inspectionData.specificCriteriaDTOList.push(this.insertCriteriaObj.commonCriteria);
            let params = {
                "ipsn":          this.inspectionData.ipRec.ipsn,
                "critCode":      this.insertCriteriaObj.commonCriteria,
                "businessUnit":  this.userData.businessUnit,
                "serialNumbers": this.inspectionData.serialList
            };
            let self = this;
            this.ipInspectInspectService.addIpCommonCriteria( params ).subscribe( data =>{
                $log.info("addIpCommonCriteria result: ", data);
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.commonCritRequiredTools && data.commonCritRequiredTools.length > 0) {
                        data.commonCritRequiredTools.forEach(item => {
                            this.domain.inspectDetails.critRequiredTools.push(item);
                        });
                    }
                    this.critRequiredTools = lodash.cloneDeep(this.domain.inspectDetails.critRequiredTools);
                    data.ipCrit.forEach( row =>{
                        row.passQty = 0;
                        row.failQty = 0;
                        this.domain.ipInspectInspectionGridData.splice( this.domain.selectedRowIndex++, 0, row );
                    } );
                }
            } );
        } else if ( this.insertCriteriaObj.blankCriteria != null ) {
            let blankCriteria = {
                "critType":                     'X',
                "critDesc":                     this.insertCriteriaObj.blankCriteria,
                "critCode":                     this.domain.selectedCriteria.critCode,
                "blankCritDesc":                this.insertCriteriaObj.blankCriteria,
                "blankInstructions":            "",
                "passQty":                      0,
                "failQty":                      0,
                "isNewCriteriaRow":             true,
                "measure":                      null,
                "attribute":                    "",
                "businessUnit":                 this.domain.selectedCriteria.businessUnit,
                "instAttachmentGrp":            0,
                "intCritType":                  "N",
                "originatingBusinessUnit":      this.domain.selectedCriteria.originatingBusinessUnit,
                "resultAttachmentGrp":          0,
                "revision":                     1,
                "critRev":                      1,
                "isSuppressedCriteriaClearing": true,
                "newBlankCriteria":             true

            };
            this.saveRow( blankCriteria, null );
        } else {
            this.modifyBlankIpCriteria();
        }
    }

    modifyBlankIpCriteria() {
        let params: any = {
            "inspectionSaveCritDTO": this.domain.selectedCriteria,
            "businessUnit":          this.userData.businessUnit
        };
        if (this.insertCriteriaObj.blankDescription) {
            params.blankCritDesc = this.insertCriteriaObj.blankDescription;
        }
        if (this.insertCriteriaObj.isBlankInstRevised) {
            params.blankInstText = this.instructionsEditMemo;
            params.blankInstChanged = true;
        }
        if (this.insertCriteriaObj.blankInstAttachRevised) {
            params.instAttachmentGrp = this.insertCriteriaObj.attachmentGrp;
        }
        this.ipInspectInspectService.modifyBlankIpCriteria(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.inspectionCriteria) {
                this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex] = data.inspectionCriteria;
                this.inspectionData.specificCriteriaDTOList[this.domain.selectedRowIndex] = data.inspectionCriteria;
                this.domain.selectedCriteria = this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex];
                this.loadInspectionData();
            }
        });
    }

    editCriteria ( description ) {
        this.insertCriteriaObj = [];
        if ( description == true ) {
            this.insertCriteriaObj.editBlank = true;
        } else {
            this.insertCriteriaObj.editInstructions = true;
            this.instructionsEditMemo = this.domain.selectedCriteria.instructions;
        }
    }

    findFormCommonCrit () {
        this.findFormLoaded.commonCriteriaFindForm = true;
        // this.timeout(() => {
        //     angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        //     openCommonCriteriaFindForm( this, "IP" );
        // }, 0);
        this.commonCriteriaFindForm.loadComponent().then((element)=>{
            element.showFindForm("IP",false);
        });
    }

    commonCriteriaFindFormGridClickOK ( rowData ) {
        this.insertCriteriaObj.commonCriteria = rowData[0].critCode;
    }

    deleteCriteria () {
        let params = {
            "deleteCriteria": true,
            "businessUnit":   this.userData.businessUnit,
            "ipsn":           this.inspectionData.ipRec.ipsn,
            "numResultSn":    this.domain.selectedCriteria.numResultSn,
            "critCode":       this.domain.selectedCriteria.critCode,
            "critRev":        this.domain.selectedCriteria.critRev,
            "critSn":         this.domain.selectedCriteria.critSN,
            "critType":       this.domain.selectedCriteria.critType,
        };
        let self = this;
        this.ipInspectInspectService.ipDeleteCriteria( params ).subscribe( data =>{
            if ( data.message ) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ipInspectInspectionGridData.splice( this.domain.selectedRowIndex, 1 );
                // this.inspectionData.specificCriteriaDTOList.splice( this.domain.selectedRowIndex, 1 );
                for (let row of this.domain.ipInspectInspectionGridData) {
                    this.calculatePassFailQty(row);
                }
            }
        } );
    }

    openStandardRemarks () {
        // angular.element( '#memoTextQuery' ).modal( 'show' );
        // openMemoText FindForm( this, "appliesToIpCriteria" );
        this.memoTextFindForm.loadComponent().then((element)=>{
            element.showFindForm(false);
        })
    }

    memoTextFindFormGridClickOK ( data ) {

        if ( this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex].result ) {
            this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex].result = data[0] + this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex].result;
        } else {
            this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex].result = data[0];
        }

        this.processResultsRemarks(this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex]);
        this.dataModified();
        this.setHasChanged();
    }

    createTimeStamp () {
        $log.info( 'createTimeStamp()' );
        let currentTime = moment().format( "MMM DD, YYYY" ) + " at " + moment().format( "h:mm:ss A" );

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime + "\n\n";

        this.resultEditor.insertText(0, timeStamp, {});
        this.changedMemotext();
    }

    saveResultRemarksAttachments ( attachmentGrp ) {
        this.dataModified();
        this.setHasChanged();
        this.domain.selectedCriteria.resultAttachmentGrp = attachmentGrp;
        this.processResultsAttachment( this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex] );
    }

    processResultsAttachment ( rowData ) {
        var critList = this.domain.ipInspectInspectionGridData.filter( c =>{
            return ( c.pk === rowData.pk ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.resultAttachmentGrp = rowData.resultAttachmentGrp;
        } );
    }

    tryAutoExpandInstructions () {
        if (this.domain.ipSetup.autoExpCritInstr == 'T') {
                // TODO: Find out usage and migration syntax.
                // let quill:any = $('#instructionsMemoContainer').dxHtmlEditor('instance').getQuillInstance();
                // if (quill.getLines().length > 13) {
                //     this.expandInstructions();
                // }
            // let quill:any = ($(this.ipInspectionImageDiv.nativeElement) as any).dxHtmlEditor('instance').getQuillInstance();
            // if (quill.getLines().length > 13) {
            //     this.expandInstructions();
            // }

            let instance : any = this.instructionsMemoContainer.instance;;

        }
    }

    loadMemoTexts() {
        let params = {
            "critType":        this.domain.selectedCriteria.critType,
            "critSN":          this.domain.selectedCriteria.critSN,
            "critCode":        this.domain.selectedCriteria.critCode,
            "critRev":         this.domain.selectedCriteria.critRev,
            "businessUnit":    this.userData.businessUnit,
            "reqCritApproval": this.domain.ipSetup.reqCritApproval,
            "memoRequestDTO":  {
                "moduleType":   "IP",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedCriteria.critType == 'X' ? this.domain.selectedCriteria.blankInstructionsMTSN : this.domain.selectedCriteria.instructionsMTSN,
                "businessUnit": this.userData.businessUnit
            }
        };
        this.dataService.getIpInspectionDetailsMemo(params).subscribe(data => {
            if (data.data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.selectedCriteria.instructions = data.data.memoHtml;
                this.tryAutoExpandInstructions();
            }
        });
    }

    getMemoText(mtsn) {

        if (!mtsn || mtsn == 0) {
            return new Promise<string>((resolve) => {
                resolve('');
            });
        }
        return new Promise<string>((resolve, reject) => {
            let riMemoTextRequestDTO = {
                "moduleType":   "IP",
                "rStatus":      "A",
                "mtsn":         mtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.ipInspectInspectService.getIpMemoText(riMemoTextRequestDTO).subscribe(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    resolve(data.memoHtml);
                }
            });
    });

    }

    changedMemotext () {
        this.dataModified();
        this.setHasChanged();
        this.processResultsRemarks( this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex] );
        this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex].isTextRevised = true;
        this.processResultsRemarks( this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex] );
    }
 //  to do(arman) doesnot use anywhere.
    addRemainingMeasurement () {
        //get critlist to tell amount of current rows;
        // this.domain.ipInspectInspectionGridData.filter( c =>{
        //     return ( c.critCode === rowData.critCode ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        // } );
    }

    addMeasurement () {
        //Find current row
        let row = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        // let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let insertCopyRow = row[0];

        //copy the values from the current row.
        $log.info( "Insert row.  Previous row is:", insertCopyRow );
        let rowIndex = this.domain.ipInspectInspectionGridData.indexOf( insertCopyRow );
        let  newRow:any = lodash.merge( {}, this.domain.ipInspectInspectionGridData[rowIndex] ); //SHALLOW COPY the row.
        this.appendMeasurement( newRow );
        newRow.isNewMeasurement = true;
        this.calculatePassFailQty(newRow);
        this.saveRow( newRow, true ).then( ()=> {
            this.recalculateRowOrder();
        } );
    }

    addRemainingMeasureRows () {
        //Find current row
        let row = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        // let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let insertCopyRow = row[0];
        //copy the values from the current row.
        $log.info( "Insert row.  Previous row is:", insertCopyRow );
        let rowIndex = this.domain.ipInspectInspectionGridData.indexOf( insertCopyRow );
        let newRow: any = lodash.merge( {}, this.domain.ipInspectInspectionGridData[rowIndex] ); //SHALLOW COPY the row.

        //get total number of rows
        var critList = this.domain.ipInspectInspectionGridData.filter( c =>{
            return ( c.critCode === newRow.critCode ) && ( c.critSN === newRow.critSN ) && ( c.critType === newRow.critType );
        } );

        var rowList = [];
        var remainingRows = this.inspectionData.ipRec.lotQty - critList.length;
        for ( var i = 0; i < remainingRows; i++ ) {
            newRow= lodash.merge( {}, this.domain.ipInspectInspectionGridData[rowIndex] );
            this.appendMeasurement( newRow );
            newRow.isNewMeasurement = true;
            rowList.push( newRow );
        }

        if ( rowList.length > 0 ) {
            this.saveMultiRow( rowList, true ).subscribe( ()=> {
                this.recalculateRowOrder();
            } );
        }
    }

    appendMeasurement ( newRow ) {
        newRow.numResultSn = 0; // this will be added at the server
        newRow.attribute = "";
        newRow.measure = null;
        newRow.passQty = 0;
        newRow.failQty = 0;
        newRow.serialNumber = null;
        newRow.piece = null;
        //newRow.serialNumber = "";
        //Auto fill serial number if serial count = 1.
        if ( this.serialList ) {
            if ( this.serialList.length === 1 && this.inspectionData.ipTypeObj.requireSerialMeasurements === 'T' ) {
                newRow.serialNumber = this.serialList[0].serialNum;
            }
        }
        // if (addToGrid) {
        //     this.domain.ipInspectInspectionGridData.splice( rowIndex + 1, 0, newRow ); //Insert row into the grid after the selected row.
        //     this.recalculateRowOrder();
        // }
    }
    deleteMeasurement () {
        //Calculate the minium number of rows for this currently selected criteria. if serialized skip preload type 1.
        //Find current row
        // let dataGrid = $('#gridContainer').dxDataGrid('instance');
        let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer ); //dataGrid.getSelectedRowsData();
        let selectedRow = rows[0];
        let numRows = this.getMeasurementQtyRows( selectedRow ).numRows;
        let measurementRows = 0;
        this.domain.ipInspectInspectionGridData.forEach( c =>{
            if ( ( c.pk === selectedRow.pk ) && ( c.critSN === selectedRow.critSN ) && ( c.critType === selectedRow.critType ) ) {
                measurementRows++;
            }
        } );
        //Allow delete if the number of rows for the criteria is above the minimum requirement.
        if ( measurementRows > numRows ) {
            let deleteRequest = {
                "deleteCriteria": false, //Delete row not the entire criteria.
                "businessUnit":   this.inspectionData.ipRec.businessUnit,
                "ipsn":           this.inspectionData.ipRec.ipsn,
                "numResultSn":    selectedRow.numResultSn,
                "critCode":       selectedRow.critCode,
                "critRev":        selectedRow.critRev,
                "critSn":         selectedRow.critSN,
                "critType":       selectedRow.critType
            };
            this.ipInspectInspectService.ipDeleteCriteria( deleteRequest );

            let rowIndex = gridGetRowIndexByKey( this.ipInspectInspectionGridContainer, selectedRow ); //dataGrid.getRowIndexByKey(selectedRow);
            gridDeleteRow( this.ipInspectInspectionGridContainer, rowIndex ); //dataGrid.deleteRow(rowIndex);
            gridSaveEditData( this.ipInspectInspectionGridContainer ); //dataGrid.saveEditData();
            let indexes = [];
            indexes.push( rowIndex - 1 );
            this.recalculateRowOrder();
            gridRefresh( this.ipInspectInspectionGridContainer ); //dataGrid.refresh();
            gridSelectRowsByIndexes( this.ipInspectInspectionGridContainer, indexes ); //dataGrid.selectRowsByIndexes(indexes);
        } else {
            let warningMessage = this.vari[0].ROW_CAN_NOT_BE_DELETED;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRow ( rowData, gridAdd ) {
        $log.info( 'saveRow', rowData );

        let saveInspectionRowRequestDTO = {
            "ipsn":                this.inspectionData.ipRec.ipsn,
            "businessUnit":        this.inspectionData.ipRec.businessUnit,
            "isCompleting":        false,
            "isSaving":            false,
            "isCriteriaRowSaving": false,
            "inspStatus":          this.inspectionData.ipRec.inspStatus,
            "qtyAccepted":         this.inspectionData.ipRec.qtyAccepted,
            "qtyRejected":         this.inspectionData.ipRec.qtyScrap,
            "qtyMrb":              this.inspectionData.ipRec.qtyMrb,
            "whoModified":         this.userData.loginId,
            //dateModified: null,
            "hostOrderNumber":     this.inspectionData.ipRec.hostOrganization,
            "ipCrit":              [],
            "serialNumbers":       this.inspectionData.serialList,
            "inspBy":              this.inspectionData.ipRec.inspBy,
            "isUpdatingOperation": true,
        };

        if ( rowData ) {
            var saveChecks = {
                "isNewCriteriaRow":             false,
                "isNewMeasurement":             false,
                "isTextRevised":                false,
                "isBlankInstRevised":           false,
                "isSuppressedCriteriaClearing": false
            };
            if ( !rowData.isNewCriteriaRow ) {
                rowData.isNewCriteriaRow = false;
            }
            if ( !rowData.isNewMeasurement ) {
                rowData.isNewMeasurement = false;
            }
            if ( !rowData.isTextRevised ) {
                rowData.isTextRevised = false;
            }
            if ( !rowData.isBlankInstRevised ) {
                rowData.isBlankInstRevised = false;
            }
            if ( !rowData.isSuppressedCriteriaClearing ) {
                rowData.isSuppressedCriteriaClearing = false;
            }

            this.processResultsRemarks( rowData );

            saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

            rowData = lodash.merge( {}, saveChecks, rowData ); //set some defaults.
            $log.info( "rowData: ", rowData );
            saveInspectionRowRequestDTO.ipCrit.push( rowData );
        }
        $log.info( 'this.saveInspectionRowRequestDTO', saveInspectionRowRequestDTO );
        //$log.info('this.rowDelta', this.rowDelta); //could be useful
        return firstValueFrom(this.ipInspectInspectService.ipInspectionSave( saveInspectionRowRequestDTO )).then( result =>{
            if (result.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
                if ( rowData && !gridAdd ) {
                    if ( lodash.isArray( result.ipCrit ) ) {
                        this.inspectionData.specificCriteriaDTOList.push(result.ipCrit[0]);
                        lodash.merge( rowData, result.ipCrit[0] );
                    }
                } else if (rowData && gridAdd) {
                    if ( lodash.isArray( result.ipCrit ) ) {
                        this.domain.ipInspectInspectionGridData.push(result.ipCrit[0]);
                        lodash.merge( rowData, result.ipCrit[0] );
                    }
                }
                rowData.isSuppressedCriteriaClearing = false;
                lodash.merge( rowData, saveChecks ); //Reset criteria save state.
                this.domain.setFlagChange( false );
                this.unlockIP( false );
                this.resetSaveChecks();
                //super.ipDataWasSaved();
            }
        } );
    }

    saveMultiRow ( rowData, gridAdd ) {
        return saveAttachmentBars(this.domain.allAttachmentBarSettings).subscribe(() => {
            $log.info( 'saveMultiRow' );

            let saveInspectionRowRequestDTO = {
                "ipsn":                this.inspectionData.ipRec.ipsn,
                "businessUnit":        this.inspectionData.ipRec.businessUnit,
                "isCompleting":        false,
                "isSaving":            false,
                "isCriteriaRowSaving": false,
                "inspStatus":          this.inspectionData.ipRec.inspStatus,
                "qtyAccepted":         this.inspectionData.ipRec.qtyAccepted,
                "qtyRejected":         this.inspectionData.ipRec.qtyScrap,
                "qtyMrb":              this.inspectionData.ipRec.qtyMrb,
                "whoModified":         this.userData.loginId,
                //dateModified: null,
                "hostOrderNumber":     this.inspectionData.ipRec.hostOrganization,
                "ipCrit":              [],
                "serialNumbers":       this.inspectionData.serialList,
                "inspBy":              this.inspectionData.ipRec.inspBy,
                "isUpdatingOperation": true
            };
            let findingPopulatedWithoutAction = false;

            for ( let i = 0;i < rowData.length; i++ ) {
                if (rowData[i].findingCode && rowData[i].findingCode !== "" && !rowData[i].actionCode) {
                    findingPopulatedWithoutAction = true;
                    break;
                }
                if ( rowData[i] ) {
                    var saveChecks = {
                        "isNewCriteriaRow":             false,
                        "isNewMeasurement":             false,
                        "isTextRevised":                false,
                        "isBlankInstRevised":           false,
                        "isSuppressedCriteriaClearing": false
                    };
                    if ( !rowData[i].isNewCriteriaRow ) {
                        rowData[i].isNewCriteriaRow = false;
                    }
                    if ( !rowData[i].isNewMeasurement ) {
                        rowData[i].isNewMeasurement = false;
                    }
                    if ( !rowData[i].isTextRevised ) {
                        rowData[i].isTextRevised = false;
                    }
                    if ( !rowData[i].isBlankInstRevised ) {
                        rowData[i].isBlankInstRevised = false;
                    }
                    if ( !rowData[i].isSuppressedCriteriaClearing ) {
                        rowData[i].isSuppressedCriteriaClearing = false;
                    }

                    this.processResultsRemarks( rowData[i] );

                    saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

                    rowData[i] = lodash.merge( {}, saveChecks, rowData[i] ); //set some defaults.
                    saveInspectionRowRequestDTO.ipCrit.push( rowData[i] );
                }
                $log.info( 'this.saveInspectionRowRequestDTO', saveInspectionRowRequestDTO );
                //$log.info('this.rowDelta', this.rowDelta); //could be useful
            }

            if (findingPopulatedWithoutAction) {
                let message = this.vari[0].PLEASE_ENTER_ACTION;
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                return this.ipInspectInspectService.ipInspectionSave( saveInspectionRowRequestDTO ).subscribe( result =>{
                    if (result.message) {
                        let warningMessage = this.getVariMessage(result.message);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
                        if (gridAdd) {
                            if ( lodash.isArray( result.ipCrit ) ) {
                                for (let i = 0; i < result.ipCrit.length; i++) {
                                    this.domain.ipInspectInspectionGridData.push(result.ipCrit[i]);
                                    lodash.merge( rowData, result.ipCrit[i] );
                                }
                            }
                        }
                        if (rowData) {
                            if (lodash.isArray(result.ipCrit)) {
                                for (let i = 0; i < rowData.length; i++) {
                                    lodash.merge(rowData[i], result.ipCrit[i]);
                                    lodash.merge(rowData[i], saveChecks); //Reset criteria save state.
                                }
                                for (let i = 0; i < result.ipCrit.length; i++) {
                                    for (let j = 0; j < this.inspectionData.specificCriteriaDTOList.length; j++) {
                                        if (result.ipCrit[i].numResultSn) {
                                            if (this.inspectionData.specificCriteriaDTOList[j].numResultSn == result.ipCrit[i].numResultSn &&
                                                this.inspectionData.specificCriteriaDTOList[j].businessUnit == result.ipCrit[i].businessUnit) {
                                                this.inspectionData.specificCriteriaDTOList[j].kQualityIndex = result.ipCrit[i].kQualityIndex;
                                                this.inspectionData.specificCriteriaDTOList[j].fValue = result.ipCrit[i].fValue;
                                                this.inspectionData.specificCriteriaDTOList[j].critIs100PctRequired = result.ipCrit[i].critIs100PctRequired;
                                            }
                                        } else {
                                            if (this.inspectionData.specificCriteriaDTOList[j].riResultPk == result.ipCrit[i].riResultPk) {
                                                this.inspectionData.specificCriteriaDTOList[j].kQualityIndex = result.ipCrit[i].kQualityIndex;
                                                this.inspectionData.specificCriteriaDTOList[j].fValue = result.ipCrit[i].fValue;
                                                this.inspectionData.specificCriteriaDTOList[j].critIs100PctRequired = result.ipCrit[i].critIs100PctRequired;
                                            }
                                        }
                                    }
                                }
                            }
                            let milStd1916Message = "";
                            if (result.criterionFailedCritList && result.criterionFailedCritList.length > 0) {
                                milStd1916Message = (this.vari[0].K_OR_F_FAILURE_1916.replace("%1%", result.criterionFailedCritList.toString()).concat("\n"));
                            }
                            if (result.failedCritList && result.failedCritList.length > 0) {
                                if (milStd1916Message.length > 0) {
                                    milStd1916Message = milStd1916Message.concat(this.vari[0].FAILED_CRITERIA_1916.replace("%1%", result.failedCritList.toString()).concat("\n"));
                                } else {
                                    milStd1916Message = (this.vari[0].FAILED_CRITERIA_1916.replace("%1%", result.failedCritList.toString()).concat("\n"));
                                }
                            }
                            if (result.passedCritList && result.passedCritList.length > 0) {
                                if (milStd1916Message.length > 0) {
                                    milStd1916Message = milStd1916Message.concat(this.vari[0].FAILED_CRITERIA_UNDONE_1916.replace("%1%", result.passedCritList.toString()).concat("\n"));
                                } else {
                                    milStd1916Message = (this.vari[0].FAILED_CRITERIA_UNDONE_1916.replace("%1%", result.passedCritList.toString()).concat("\n"));
                                }
                            }
                            if (milStd1916Message.length > 0) {
                                this.tipSharedService.messageDialogBoxService.show(milStd1916Message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        }
                        if (rowData.length > 0 && this.tmpSelectedCriteria && this.tmpSelectedCriteria.ipNumResultPk == rowData[0].ipNumResultPk) {
                            this.domain.setFlagChange(false);
                            this.unlockIP( false );
                            this.resetSaveChecks();
                            //super.ipDataWasSaved();
                            this.isInAutoAcceptMode = false;
                        }
                    }
                } );
            }
        });
    }

    resetToOrig () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).subscribe(() => {
            $log.info( "resetToOrig" );
            this.unlockIP( false );
            this.setFlagChange( false );
            this.getData();
        });
    }

    recalculateRowOrder () {
        for ( let i = 0; i < this.domain.ipInspectInspectionGridData.length; i++ ) {
            this.domain.ipInspectInspectionGridData[i].rowOrder = i + 1;
        }
    }

    getMeasurementQtyRows ( criteria ) {
        let preLoad = "";
        if ( criteria.preloadQtyType ) {
            preLoad = criteria.preloadQtyType.toUpperCase();
        }
        let sampleSize = criteria.sampleSize < 1 ? 1 : criteria.sampleSize;
        let rowsPerPiece = criteria.numberRowsPerPiece ? criteria.numberRowsPerPiece : 0;
        let numRows = 0;
        let rpp = 1;
        switch ( preLoad ) {
            case "1":
                numRows = ( this.inspectionData.ipRec.isSerialized === 'T' ) ? sampleSize : 1;
                break;
            case "M":
                numRows = sampleSize;
                break;
            case "S":
                numRows = sampleSize * rowsPerPiece;
                rpp = rowsPerPiece;
                break;
            default:
                $log.warn( "Unknown preloadQtyType value when evaluating deletion of measurement row." );
        }
        if ( numRows < 1 ) {
            numRows = 1;
        }
        let response = {
            "numRows":      numRows,
            "rowsPerPiece": rpp //For looping, to count pieces.
        };
        return response;
    }

    processResultsRemarks ( rowData ) {
        rowData.isTextRevised = true;
        //set text to all other criteria lines?  Work around for master/detail issue.
        let  critList = this.domain.ipInspectInspectionGridData.filter( c =>{
            return ( c.pk === rowData.pk ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.result = rowData.result;
        } );
    }

    resetSaveChecks () {
        this.domain.ipInspectInspectionGridData = this.inspectionData.specificCriteriaDTOList;
        for ( var i = 0;i < this.domain.ipInspectInspectionGridData.length;i++ ) {
            var saveChecks = {
                "isNewCriteriaRow":             false,
                "isNewMeasurement":             false,
                "isTextRevised":                false,
                "isBlankInstRevised":           false,
                "isSuppressedCriteriaClearing": false
            };
            this.domain.ipInspectInspectionGridData[i] = lodash.merge( this.domain.ipInspectInspectionGridData[i], saveChecks );
        }
    }

    manageRows () {
        if (this.domain.selectedCriteria.critIs100PctRequired == "T") {
            let message = this.vari[0].MANAGE_ROWS_FAILED_CRITERIA_1916.replace( "%1%", this.domain.selectedCriteria.critCode );
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.addRemainingMeasureRows();
                }
            });
        } else {
            ($(this.ipInspectManageRows.nativeElement) as any).modal('show');
        }
    }

    saveRecordRow () {
        let saveDefer = this.saveRow( this.domain.selectedCriteria , null);
        saveDefer.then( () => {
            this.setFlagChange( false );
            this.unlockIP( false );
        } );
    }

    drilldownRevisedBy ( index ) {
        let datagrid = getGridInstance( this.ipFaiDetailGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                //this.viewInfoDrilldown( data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
                this.infoDrillDown.loadComponent().then(component => {
                    component.showInfoDrilldown("IP", {
                        drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                        drilldownValue: data.whoModified,
                        businessUnit: this.userData.businessUnit
                    } );
                });
            } );
        }
    }

    drilldownReviewedBy ( index ) {
        let datagrid = getGridInstance( this.ipFaiDetailGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                //this.viewInfoDrilldown( data.reviewedBy, this.vari[0].REVIEWED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
                this.infoDrillDown.loadComponent().then(component => {
                    component.showInfoDrilldown("IP", {
                        drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                        drilldownValue: data.reviewedBy,
                        businessUnit: this.userData.businessUnit
                    } );
                });
            } );
        }
    }

    drilldownCompletedBy ( index ) {
        let datagrid = getGridInstance( this.ipFaiDetailGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                //this.viewInfoDrilldown( data.completedBy, this.vari[0].COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
                this.infoDrillDown.loadComponent().then(component => {
                    component.showInfoDrilldown("IP", {
                        drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                        drilldownValue: data.completedBy,
                        businessUnit: this.userData.businessUnit
                    } );
                });
            } );
        }
    }

    setMeasurementFailed() {
        for (let row of this.domain.ipInspectInspectionGridData) {
            if (row.measurementType == "V") {
                if ((row.measure != null || row.dataCollection || row.dateCapture) && this.isMeasurementPass(row.measure, row.specMin, row.specMax, row.target, row.toleranceType, row.validateAlphanumVal, row.alphaNumericTarget, row.dataCollection, row.dateCapture)) {
                    row.isMeasurementFailed = false;
                } else if (row.measure != null || (row.validateAlphanumVal == 'T' && row.dataCollection)) {
                    row.isMeasurementFailed = true;
                }
            }
        }
    }

    isSerialPiecePairMember(array, pair) {
        for (let i = 0; i < array.length; i++) {
            if (array[i].serialNumber == pair.serialNumber && array[i].piece == pair.piece) {
                return true;
            }
        }
        return false;
    }

    removeSerialPiecePairFromArray(array, pair) {
        for (let i = 0; i < array.length; i++) {
            if (array[i].serialNumber == pair.serialNumber && array[i].piece == pair.piece) {
                array.splice(i, 1);
                break;
            }
        }
    }

    handleKeys(e, args) {
        let selKey = e.component.getSelectedRowKeys();
        e.component.saveEditData().done(() => {
            if (selKey.length) {
                var currentKey = selKey[0];
                var index = e.component.getRowIndexByKey(currentKey);
                if (args.event.keyCode == 38) {
                    e.component.cancelEditData();
                    index--;
                } else if (args.event.keyCode == 40 || args.event.keyCode == 13) {
                    e.component.cancelEditData();
                    index++;
                }
                if (index >= 0 && index < e.component.totalCount()) {
                        e.component.beginUpdate();
                        e.component.selectRowsByIndexes([ index ]);
                        $log.info('Cell Component', e.component.getCellElement(index, e.dataField));
                        e.component.focus(e.component.getCellElement(index, e.dataField));
                        if (e.dataField == 'measure' && e.row.data.measurementType == 'V') {
                            e.component.editCell(index, e.dataField);
                        } else if (e.dataField == 'passQty' || e.dataField == 'failQty') {
                            let overrideNoEdit = false;
                            if (this.userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus == 'T') {
                                let statusCode = e.row.data.operationStatus;
                                let opStatus = this.inspectionData.gOperationStatusList.find(item => {
                                    return item.statusCode == statusCode;
                                });
                                if (opStatus && opStatus.suppressCriteriaMeasureRi == 'T') {
                                    overrideNoEdit = true;
                                }
                            }
                            if (!((e.row.data.measurementType === 'V' || (e.row.data.measurementType === 'A' && (this.countResultRows(e.row.data.pk) != 1 || e.row.data.sampleSize <= 1)))
                                && !overrideNoEdit)) {
                                e.component.editCell(index, e.dataField);
                            }
                        }
                        e.component.endUpdate();

                }
            }
        });
        args.event.preventDefault();
        args.event.stopPropagation();
    }

    calculatePassFailQty(data) {
        if (data.critType == "X") {
            if (data.attribute == "PASS") {
                data.passQty = 1;
                data.failQty = 0;
            } else if (data.attribute == "FAIL") {
                data.passQty = 0;
                data.failQty = 1;
            } else {
                data.passQty = 0;
                data.failQty = 0;
            }
        } else if (data.measurementType == "V") {
            //Variable Actual
            let dupRows = [];
            for (let i = 0; i < this.domain.ipInspectInspectionGridData.length; i++) {
                if (this.domain.ipInspectInspectionGridData[i].pk == data.pk) {
                    dupRows.push(this.domain.ipInspectInspectionGridData[i]);
                }
            }
            if (dupRows.length > 1) {
                //one row per piece
                if (dupRows.length == data.sampleSize) {
                    let multiComplete = 0;
                    let multiFailed = 0;
                    if ((data.measure != null || data.dataCollection || data.dateCapture) && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.target, data.toleranceType, data.validateAlphanumVal, data.alphaNumericTarget, data.dataCollection, data.dateCapture)) {
                        data.isMeasurementFailed = false;
                    } else if (data.measure != null || (data.validateAlphanumVal == 'T' && data.dataCollection)) {
                        data.isMeasurementFailed = true;
                    }
                    for (let j = 0; j < dupRows.length; j++) {
                        if ((dupRows[j].measure != null || dupRows[j].dataCollection || dupRows[j].dateCapture) && this.isMeasurementPass(dupRows[j].measure, dupRows[j].specMin, dupRows[j].specMax, dupRows[j].target, dupRows[j].toleranceType, dupRows[j].validateAlphanumVal, dupRows[j].alphaNumericTarget, dupRows[j].dataCollection, dupRows[j].dateCapture)) {
                            multiComplete++;
                        } else if (dupRows[j].measure != null || (dupRows[j].validateAlphanumVal == 'T' && dupRows[j].dataCollection)) {
                            multiFailed++;
                        }
                    }
                    data.passQty = multiComplete;
                    data.failQty = multiFailed;
                } else { //multiple rows per piece
                    let passes = [];
                    let failures = [];
                    for (let j = 0; j < dupRows.length; j++) {
                        let pair = {
                            "serialNumber": dupRows[j].serialNumber,
                            "piece":        dupRows[j].piece
                        };
                        if ((dupRows[j].measure != null || dupRows[j].dataCollection || dupRows[j].dateCapture) && this.isMeasurementPass(dupRows[j].measure, dupRows[j].specMin, dupRows[j].specMax, dupRows[j].target, dupRows[j].toleranceType, dupRows[j].validateAlphanumVal, dupRows[j].alphaNumericTarget, dupRows[j].dataCollection, dupRows[j].dateCapture)) {
                            dupRows[j].isMeasurementFailed = false;
                            if (!this.isSerialPiecePairMember(failures, pair) && !this.isSerialPiecePairMember(passes, pair)) {
                                passes.push(pair);
                            }
                        } else if (dupRows[j].measure != null || (dupRows[j].validateAlphanumVal == 'T' && dupRows[j].dataCollection)) {
                            dupRows[j].isMeasurementFailed = true;
                            if (this.isSerialPiecePairMember(passes, pair)) {
                                this.removeSerialPiecePairFromArray(passes, pair);
                            }
                            if (!this.isSerialPiecePairMember(failures, pair)) {
                                failures.push(pair);
                            }
                        } else {
                            dupRows[j].isMeasurementFailed = false;
                        }
                    }
                    data.passQty = passes.length;
                    data.failQty = failures.length;
                }
            } else { //one row per criteria
                if ((data.measure != null || data.dataCollection || data.dateCapture) && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.target, data.toleranceType, data.validateAlphanumVal, data.alphaNumericTarget, data.dataCollection, data.dateCapture)) {
                    data.passQty = data.sampleSize;
                    data.failQty = 0;
                    data.isMeasurementFailed = false;
                } else if ((data.toleranceType == 'A' && !data.dataCollection) || (data.toleranceType == 'K' && !data.dateCapture)) {
                    data.passQty = 0;
                    data.failQty = 0;
                    data.isMeasurementFailed = false;
                } else if (data.measure != null || (data.validateAlphanumVal == 'T' && data.dataCollection)) {
                    data.passQty = 0;
                    data.failQty = data.sampleSize;
                    data.isMeasurementFailed = true;
                }
            }
        } else if (data.measurementType == "A") {
            //Pass/Fail
            let dupRows = [];
            for (let i = 0; i < this.domain.ipInspectInspectionGridData.length;i++) {
                if (this.domain.ipInspectInspectionGridData[i].pk == data.pk) {
                    dupRows.push(this.domain.ipInspectInspectionGridData[i]);
                }
            }
            if (dupRows.length > 1) {
                //one row per piece
                if (dupRows.length == data.sampleSize) {
                    let multiComplete = 0;
                    let multiFailed = 0;
                    for (let j = 0; j < dupRows.length; j++) {
                        if (dupRows[j].attribute == "PASS") {
                            multiComplete++;
                        } else if (dupRows[j].attribute == "FAIL") {
                            multiFailed++;
                        }
                    }
                    data.passQty = multiComplete;
                    data.failQty = multiFailed;
                } else { //multiple rows per piece
                    let passes = [];
                    let failures = [];
                    for (let j = 0; j < dupRows.length; j++) {
                        let pair = {
                            "serialNumber": dupRows[j].serialNumber,
                            "piece":        dupRows[j].piece
                        };
                        if (dupRows[j].attribute == "PASS") {
                            dupRows[j].isMeasurementFailed = false;
                            if (!this.isSerialPiecePairMember(failures, pair) && !this.isSerialPiecePairMember(passes, pair)) {
                                passes.push(pair);
                            }
                        } else if (dupRows[j].attribute == "FAIL") {
                            dupRows[j].isMeasurementFailed = true;
                            if (this.isSerialPiecePairMember(passes, pair)) {
                                this.removeSerialPiecePairFromArray(passes, pair);
                            }
                            if (!this.isSerialPiecePairMember(failures, pair)) {
                                failures.push(pair);
                            }
                        } else {
                            dupRows[j].isMeasurementFailed = false;
                        }
                    }
                    data.passQty = passes.length;
                    data.failQty = failures.length;
                }
            } else { //one row per criteria
                if (data.attribute == "PASS") {
                    data.passQty = data.sampleSize;
                    data.failQty = 0;
                } else if (data.attribute == "FAIL") {
                    data.passQty = 0;
                    data.failQty = data.sampleSize;
                } else {
                    data.passQty = 0;
                    data.failQty = 0;
                }
            }
        }
        let differ = false;
        for (let c = 0; c < this.domain.ipInspectInspectionGridData.length; c++) {
            if (this.domain.ipInspectInspectionGridData[c].pk == data.pk) {
                if (this.domain.ipInspectInspectionGridData[c].passQty != data.passQty) {
                    differ = true;
                }
                this.domain.ipInspectInspectionGridData[c].passQty = data.passQty;
                if (this.domain.ipInspectInspectionGridData[c].failQty != data.failQty) {
                    differ = true;
                }
                this.domain.ipInspectInspectionGridData[c].failQty = data.failQty;
            }
        }
        for (let c = 0; c < this.domain.ipInspectInspectionGridData.length; c++) {
            if (this.domain.ipInspectInspectionGridData[c].pk == data.pk) {
                this.criteriaStatusUpdate(this.domain.ipInspectInspectionGridData[c]);
                this.attributeUpdate(this.domain.ipInspectInspectionGridData[c]);
            }
        }
        if (differ) {
            this.setHasChanged();
            this.dataModified();
        }
    }

    // calculatePassFailQty(data) {
    //     //Variable Actual
    //     if (data.measurementType == "V") {
    //         let dupRows = [];
    //         for (let i = 0; i < this.domain.ipInspectInspectionGridData.length;i++) {
    //             if (this.domain.ipInspectInspectionGridData[i].critCode == data.critCode) {
    //                 dupRows.push(this.domain.ipInspectInspectionGridData[i]);
    //             }
    //         }
    //         if (dupRows.length > 1) {
    //             //one row per piece
    //             if (dupRows.length == data.sampleSize) {
    //                 let multiComplete = 0;
    //                 let multiFailed = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].measure != null && this.isMeasurementPass(dupRows[i].measure, dupRows[i].specMin, dupRows[i].specMax, dupRows[i].toleranceType) ) {
    //                         multiComplete++;
    //                         data.isMesurementFailed = false;
    //                     } else if (dupRows[i].measure != null) {
    //                         multiFailed++;
    //                         data.isMesurementFailed = true;
    //                         // this.setFailedMeasurementToRed(dupRows[i]);
    //                     }
    //                 }
    //                 data.passQty = multiComplete;
    //                 data.failQty = multiFailed;
    //             }
    //             //multiple rows per piece
    //             else {
    //                 let totalDone = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].serialNumber == data.serialNumber && dupRows[i].piece == data.piece && dupRows[i].measure != null) {
    //                         totalDone++;
    //                     }
    //                 }
    //                 if (totalDone < 2) {
    //                     if (data.measure != null && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.toleranceType) ) {
    //                         data.passQty++;
    //                         data.isMesurementFailed = false;
    //                     } else if (data.measure != null) {
    //                         data.failQty++;
    //                         data.isMesurementFailed = true;
    //                         // this.setFailedMeasurementToRed(data);
    //                     }
    //                 }
    //             }
    //         }
    //         //one row per criteria
    //         else {
    //             if (data.measure >= data.specMin && data.measure <= data.specMax) {
    //                 data.passQty = data.sampleSize;
    //                 data.failQty = 0;
    //                 data.isMesurementFailed = false;
    //             } else {
    //                 data.passQty = 0;
    //                 data.failQty = data.sampleSize;
    //                 data.isMesurementFailed = true;
    //                 // this.setFailedMeasurementToRed(data);
    //             }
    //         }
    //     }

    //     //Pass/Fail
    //     if (data.measurementType == "A") {
    //         let dupRows = [];
    //         for (let i = 0; i < this.domain.ipInspectInspectionGridData.length;i++) {
    //             if (this.domain.ipInspectInspectionGridData[i].critCode == data.critCode) {
    //                 dupRows.push(this.domain.ipInspectInspectionGridData[i]);
    //             }
    //         }
    //         if (dupRows.length > 1) {
    //             //one row per piece
    //             if (dupRows.length == data.sampleSize) {
    //                 let multiComplete = 0;
    //                 let multiFailed = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].attribute == "PASS") {
    //                         multiComplete++;
    //                     } else if (dupRows[i].attribute == "FAIL") {
    //                         multiFailed++;
    //                     }
    //                 }
    //                 data.passQty = multiComplete;
    //                 data.failQty = multiFailed;
    //             }
    //             //multiple rows per piece
    //             else {
    //                 let totalDone = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].serialNumber == data.serialNumber && dupRows[i].piece == data.piece && dupRows[i].attribute != null) {
    //                         totalDone++;
    //                     }
    //                 }
    //                 if (totalDone < 2) {
    //                     if (data.attribute == "PASS") {
    //                         data.passQty++;
    //                     } else if (data.attribute == "FAIL") {
    //                         data.failQty++;
    //                     }
    //                 }
    //             }
    //         }
    //         //one row per criteria
    //         else {
    //             if (data.attribute == "PASS") {
    //                 data.passQty = data.sampleSize;
    //                 data.failQty = 0;
    //             } else if (data.attribute == "FAIL") {
    //                 data.passQty = 0;
    //                 data.failQty = data.sampleSize;
    //             } else {
    //                 data.passQty = 0;
    //                 data.failQty = 0;
    //             }
    //         }
    //     }

    //     for ( let c = 0; c < this.domain.ipInspectInspectionGridData.length; c++ ) {
    //         if ( this.domain.ipInspectInspectionGridData[c].critCode == data.critCode ) {
    //             this.domain.ipInspectInspectionGridData[c].passQty = data.passQty;
    //             this.domain.ipInspectInspectionGridData[c].failQty = data.failQty;
    //         }
    //     }
    // }

    isMeasurementPass(measure, specMin, specMax, target, toleranceType, validateAlphanumVal, alphaNumericTarget, dataCollection, dateCapture) {
        let measurementPass = true;
        if (toleranceType == null) toleranceType = "T"; //JPC - Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
        switch (toleranceType.toUpperCase()) {
            case "B":
            case "U":
            case "M": // Strict
                measurementPass = ((specMin <= measure) && (measure <= specMax)); // || (measure == target);
                break;
            case "N": //Min only
                measurementPass = (measure >= specMin); // || (measure == target);
                break;
            case "X": //Max only
                measurementPass = (measure <= specMax); // || (measure == target);
                break;
            case "T":
            case "D":
                measurementPass = true;
                break;
            case "A":
                if (validateAlphanumVal == 'T') {
                    if (alphaNumericTarget) {
                        measurementPass = dataCollection === alphaNumericTarget;
                    } else {
                        measurementPass = true;
                    }
                } else {
                    measurementPass = dataCollection ? true : false;
                }
                break;
            case "K":
                measurementPass = dateCapture ? true : false;
                break;
            default:
                $log.warn("Unknown Tolernace type when evaluating new measurement.");
        }
        return measurementPass;
    }

    // isMeasurementPass(measure, specMin, specMax, toleranceType) {
    //     let measurementPass = true;
    //     if (toleranceType == null) {
    //         toleranceType = "T"; //JPC - Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
    //     }
    //     switch (toleranceType.toUpperCase()) {
    //         case "B":
    //         case "U":
    //         case "M": // Strict
    //             measurementPass = ((specMin <= measure) && (measure <= specMax));
    //             break;
    //         case "N": //Min only
    //             measurementPass = (measure >= specMin);
    //             break;
    //         case "X": //Max only
    //             measurementPass = (measure <= specMax);
    //             break;
    //         case "T":
    //         case "D":
    //             measurementPass = true;
    //             break;
    //         default:
    //             $log.warn("Unknown Tolernace type when evaluating new measurement.");
    //     }
    //     return measurementPass;
    // }

    // setFailedMeasurementToRed(rowData) {
    //     let dataGrid = getGridInstance( this.ipInspectInspectionGridContainer );
    //     let rowIndex = dataGrid.getRowIndexByKey( rowData );
    //     if ( dataGrid.getCellElement( rowIndex, 'measure' ) ) {
    //         dataGrid.getCellElement( rowIndex, 'measure' ).addClass( "tip-red-background" );
    //     }
    // }

    expandIPInspectGrid() {
        this.showInspectionText = false;
        getGridInstance(this.ipInspectInspectionGridContainer).option('height', 750);
    }

    shrinkIPInspectGrid() {
        this.showInspectionText = true;
        getGridInstance(this.ipInspectInspectionGridContainer).option('height', 500);
    }

    openAssetNumberFindForm() {
        if (!this.toolNumEntry.toolBeingValidated) {
            this.findFormLoaded.assetNumberFindForm = true;
            // this.timeout(() => {
            //     angular.element('#assetNumberQuery').modal('show');
            //     openAssetNumberFindForm(this, false, null, null);
            // }, 0);
            this.assetNumberFindForm.loadComponent().then((element)=>{
               element.showFindForm(false,null,null);
            });
        }
    }

    assetNumberFindFormGridClickOK(dataList) {
        if (dataList && dataList.length > 0) {
            this.toolNumEntry.toolNum = dataList[0].toolNum;
        }

    }

    importIpCriteriaResults() {
        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            inputElem.setAttribute( "ng-model", "file" );
            inputElem.setAttribute( "ng-change", "uploadCriteriaResultsFile()" );
            inputElem.setAttribute( "accept", ".qif, .xml" );

            var self = this;
            //to do(arman) -- doesnot find reference.
            inputElem.addEventListener( 'change', ( evt ) => {
                var selectedFiles = evt.target.files;
                var fileRef = selectedFiles[0];
                this.uploadCriteriaResultsFile(fileRef);
                evt.target.value = null;
            }, false );
        }
        inputElem.click();
    }

    uploadCriteriaResultsFile(file) {
        let saveInspectionRowRequestDTO = {
            "ipsn":                this.inspectionData.ipRec.ipsn,
            "businessUnit":        this.inspectionData.ipRec.businessUnit,
            "isCompleting":        false,
            "isSaving":            false,
            "isCriteriaRowSaving": false,
            "inspStatus":          this.inspectionData.ipRec.inspStatus,
            "qtyAccepted":         this.inspectionData.ipRec.qtyAccepted,
            "qtyRejected":         this.inspectionData.ipRec.qtyScrap,
            "qtyMrb":              this.inspectionData.ipRec.qtyMrb,
            "whoModified":         this.userData.loginId,
            "hostOrderNumber":     this.inspectionData.ipRec.hostOrganization,
            "ipCrit":              [],
            "serialNumbers":       this.inspectionData.serialList,
            "inspBy":              this.inspectionData.ipRec.inspBy,
            "isUpdatingOperation": true,
        };

        if ( !file ) {
            return;
        }
        var reader = new FileReader();
        reader.onload = (e) => {
            var xmlData = e.target.result;
            let params = {
                "businessUnit":   this.userData.businessUnit,
                "loginId":        this.userData.loginId,
                "xmlString":      xmlData,
                "inspectionData": saveInspectionRowRequestDTO
            };
            let self = this;
            this.dataService.uploadIpCriteriaResults(params).then( data => {
                if ( data.data.message ) {
                    let warningMessage = this.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("%1%", file.name);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.getData();
                }
            });
        };
        reader.readAsText(file);
    }

    showWarningMessage(msg, decision) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    getCustomDataCalcGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TEST_NAME
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang.FINAL,
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":    'center',
                "dataField":    'valueDesc',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.VALUE_DESCRIPTION
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "caption":      lang.VARIABLE_ACTUAL,
                "cellTemplate": function ( container, options ) {
                    container[0].innerText = Number(options.data.measure).toFixed(options.data.minimumDecimalPrecision);
                    if ( options.data.retrievalMethod == 'Formula' ) {
                        container.addClass('readonly');
                    } else {
                        container.addClass('tip-yellow-background');
                    }
                    if (options.data.toleranceMin && options.data.toleranceMax) {
                        if (options.data.measure) {
                            let measureVar = options.data.measure ? Number(options.data.measure) : 0;
                            let minVar = Number(options.data.toleranceMin);
                            let maxVar = Number(options.data.toleranceMax);
                            if (measureVar >= minVar
                                && measureVar <= maxVar) {
                                container.addClass('tip-green-background');
                            } else {
                                container.addClass('tip-red-background');
                            }
                        } else  {
                            if (options.data.retrievalMethod != 'Formula') {
                                container.addClass('tip-yellow-background');
                            }
                        }
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    "retrievalMethod",
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.RETRIEVAL_METHOD,
                "lookup":       {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "Method",
                    "displayExpr": "Method"
                },
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'deviceId',
            //     "caption":   lang.DEVICE_ID
            // },
            {
                "alignment":    'center',
                "dataField":    'toleranceMin',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOLERANCE_MIN
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMax',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOLERANCE_MAX
            },
            {
                "alignment":    'center',
                "dataField":    'formula',
                "caption":      lang.FORMULA,
                "cssClass":     'readonly',
                "allowEditing": false,
                "minWidth":     300
            }
        ];
        return columns;
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        gridConfig['selection'] = { "mode": 'single' };
        gridConfig['editing'] =  { "mode": 'cell' };
        gridConfig.onContentReady = ( e ) => {
            let  dataGrid = getGridInstance(this.customDataCalcGridContainer);
            this.customDataCalcGridInstance = e.component;
        };
        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.dataIndex ]);
                if (e.row.data.retrievalMethod == "Formula") {
                    if (e.dataField == "measure") {
                        e.editorOptions.readOnly = true;
                    }
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
        };

        gridConfig['onRowUpdated'] = (e) => {
            this.editCustomDataRow = true;
            this.evaluateFormula();
        };

        // gridConfig.stateStoring = initGridStateStoring(self, this.gridListContainer, this.gridListGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, this.gridListContainer, this.gridListGenericName, this.gridConfigList, this.vari[0]);
        // };

        return gridConfig;
    }

    cancelCustomDataChanges() {
        this.customDataCalcGridData = lodash.cloneDeep(this.currentCustomGrid);
        this.editCustomDataRow = false;
    }

    showWarnForToleranceOutOfRange() {
        let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        for (let index = 0; index < this.customDataCalcGridData.length ; index++) {
            let row = this.customDataCalcGridData[index];
            if (row.measure && row.toleranceMin && row.toleranceMax) {
                if (Number(row.measure) < Number(row.toleranceMin) || Number(row.measure) > Number(row.toleranceMax)) {
                    let warningMessage = this.vari[0].ONE_OR_MORE_CUSTOM_DATA_CALCULATIONS_ARE_NOT_WITHIN_TOLERANCE;
                    warningMessage = warningMessage.replace("%1%", rows[0].critCode);
                    return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(res => res == this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
        return Promise.resolve(true);
    }

    saveCustomDataChanges() {
        this.showWarnForToleranceOutOfRange().then(continueSaving => {
            if (continueSaving) {
                getGridInstance(this.customDataCalcGridContainer).saveEditData().then(() => {
                    this.saveCustomDataToDb();
                });
            }
        });
    }

    saveCustomDataToDb() {
        let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        let customDataCalc: any = {};
        customDataCalc.customGrid = this.customDataCalcGridData;
        let gridString = JSON.stringify(customDataCalc);
        let ipNumCustomDataCalc = this.currentIpNumCustomData ? this.currentIpNumCustomData : null;
        if (ipNumCustomDataCalc) {
            ipNumCustomDataCalc.customDataCalc = gridString;
        }
        let params = {
            "ipNumCustDataCalc": ipNumCustomDataCalc,
            "businessUnit":      this.userData.businessUnit
        };
        this.ipInspectInspectService.saveIpNumCustomDataCalcHist(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentIpNumCustomData = data.ipNumCustDataCalcHist;
                let customData = data.ipNumCustDataCalcHist.customDataCalc;
                let gridData = JSON.parse(customData).customGrid;
                var i = 0;
                if (gridData && gridData.length > 0) {
                    gridData.sort((a, b)=>{
                        if (a.displayOrder < b.displayOrder) {
                            return -1;
                        }
                        if (a.displayOrder > b.displayOrder) {
                            return 1;
                        }
                        return 0;
                    });
                }
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].toleranceMin = rows[0].specMin;
                        gridData[i].toleranceMax = rows[0].specMax;
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData = gridData;
                this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
                this.editCustomDataRow = false;
            }
        });
    }

    disableCustomButton() {
        let dataGrid = getGridInstance( this.ipInspectInspectionGridContainer );
        if (dataGrid) {
            let row = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
            if (row && row.length > 0) {
                return !(row[0].measurementType == 'V' && row[0].toleranceType == 'C');
            } else {
                return true;
            }
        } else {
            return true;
        }
    }

    customDataCalc() {
        this.editCustomDataRow = false;
        this.customDataCalcGridData = [];
        this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
        let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        this.critCodeDesc = rows[0].critDesc;
        let params = {
            "ipNumResultPk": rows[0].ipNumResultPk,
            "businessUnit":  rows[0].businessUnit
        };
        this.ipInspectInspectService.getCustomDataCalcRunTimeData(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.customData) {
                this.currentIpNumCustomData = data.customData;
                let customData = data.customData.customDataCalc;
                let gridData = JSON.parse(customData).customGrid;
                var i = 0;
                if (gridData && gridData.length > 0) {
                    gridData.sort((a, b)=>{
                        if (a.displayOrder < b.displayOrder) {
                            return -1;
                        }
                        if (a.displayOrder > b.displayOrder) {
                            return 1;
                        }
                        return 0;
                    });
                }
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = rows[0].measure;
                        gridData[i].toleranceMin = rows[0].specMin;
                        gridData[i].toleranceMax = rows[0].specMax;
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                    gridData[i].minimumDecimalPrecision = rows[0].minimumDecimalPrecision == null ? 2 : rows[0].minimumDecimalPrecision;
                }
                this.customDataCalcGridData = gridData;
                this.numOfCustomRows = this.customDataCalcGridData.length;
                this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
                ($(this.ipCustomModal.nativeElement) as any).modal('show');
            }
        });
    }

    customModalClickOk() {
        if (this.editCustomDataRow) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        } else {
            let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
            let finalRow: any = {};
            var i = 0;
            for (;i < this.customDataCalcGridData.length ; i++) {
                if (this.customDataCalcGridData[i].finalChekbox == "T") {
                    finalRow = this.customDataCalcGridData[i];
                }
            }
            let prevMeasure = rows[0].measure;
            rows[0].measure = finalRow && finalRow.measure ? finalRow.measure : rows[0].measure;
            if (rows[0].measure && rows[0].measure != prevMeasure) {
                this.dataModified();
                this.calculatePassFailQty(rows[0]);
                this.criteriaStatusUpdateForCustomData(rows[0]);
            }

        }
    }

    goBackCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                if (rowIndex != 0) {
                    rowIndex = rowIndex - 1;
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            }
        }
    }

    goForwardCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                if (rowIndex != (rows.length - 1)) {
                    rowIndex = rowIndex + 1;
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            }
        }
    }

    goFirstCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let rowIndex = 0;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    goLastCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let rowIndex = rows.length - 1;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    disableForwardCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == rows.length - 1);
            }
            return true;
        } else {
            return true;
        }
    }

    disableBackCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == 0);
            }
            return true;
        } else {
            return true;
        }
    }

    evaluateFormula() {
        for (let item in this.customDataCalcGridData) {
            if (!this.isNullOrEmpty(this.customDataCalcGridData[item].formula)) {
                let identifierValues = {};
                this.customDataCalcGridData.forEach(element => {
                    identifierValues[element.identifier] = element.measure ? Number(element.measure) : 0;
                });
                let currentFormula = this.customDataCalcGridData[item].formula;
                for (let key in identifierValues) {
                    currentFormula = currentFormula.split(key).join(identifierValues[key]);
                }
                this.customDataCalcGridData[item].measure = eval(currentFormula);
            }
        }
        getGridInstance(this.customDataCalcGridContainer).refresh();
    }

    disableMachineButton(whereFrom) {
        if (whereFrom == 'inspCriteria') {
            let dataGrid = this.dataGrid.getGridInstance();
            if (dataGrid && this.disableCustomButton()) {
                let row = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
                if (row && row.length > 0 && this.domain.ipSelectRow) {
                    return !(row[0].machineCapable == 'T' && this.domain.ipSelectRow.inspStatus == 'S');
                } else {
                    return true;
                }
            } else {
                return true;
            }
        } else if (whereFrom == 'customDataCalc') {
            let dataGrid = getGridInstance(this.customDataCalcGridContainer);
            if (dataGrid) {
                let rows = gridGetSelectedRowsDataAll(this.customDataCalcGridContainer);
                if (rows && rows.length > 0) {
                    return (rows[0].retrievalMethod == 'Formula' || rows[0].retrievalMethod == 'Entry');
                } else {
                    return true;
                }
            } else {
                return true;
            }
        }
    }


    machine(whereFrom) {
        ($(this.ipMachineModal.nativeElement) as any).modal('show');
        this.customDataMachineFunctioning = false;
        this.isInPollingMode = false;
        this.isInAutoAcceptMode = false;
        let inspRows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        this.machineVariableActual = null;
        if (whereFrom == 'inspCriteria') {
            this.currentCritCodeMachineDataRetrievalMethod = inspRows ? inspRows[0].machineDataRetrievalMethod : 'S';
            this.currentCritCodeDeviceId = inspRows ? inspRows[0].machineDataDeviceId : "";
        } else if (whereFrom == 'customDataCalc') {
            this.customDataMachineFunctioning = true;
            let rows = gridGetSelectedRowsDataAll( this.customDataCalcGridContainer );
            if (rows) {
                switch (rows[0].retrievalMethod) {
                    case "Formula":
                        this.currentCritCodeMachineDataRetrievalMethod = 'F';
                        break;
                    case "Static":
                        this.currentCritCodeMachineDataRetrievalMethod = 'S';
                        break;
                    case "Polling":
                        this.currentCritCodeMachineDataRetrievalMethod = 'P';
                        break;
                    case "Entry":
                        this.currentCritCodeMachineDataRetrievalMethod = 'E';
                        break;
                    default:
                        this.currentCritCodeMachineDataRetrievalMethod = '';
                        break;
                }
                this.currentCritCodeDeviceId = rows[0].deviceId ? rows[0].deviceId : (inspRows[0].machineDataDeviceId ?
                    inspRows[0].machineDataDeviceId : "");
            }
        }
    }

    disableMachineDataPromptOk() {
        return this.currentCritCodeDeviceId == "" || this.currentCritCodeDeviceId == null
            || (this.customDataMachineFunctioning && !this.machineVariableActual);
    }

    machineDataPromptClickOk() {
        if (this.customDataMachineFunctioning) {
            this.customDataCalcGridData[this.customDataCalcIndex].measure = this.machineVariableActual;
            getGridInstance(this.customDataCalcGridContainer).saveEditData().then(() => {
                this.evaluateFormula();
            });
            this.isInPollingMode = false;
        } else {
            this.initiateMachineFunction();
        }
    }

    initiateMachineFunction() {
        if (this.vari[0].GET_REQUEST_URL_PREFIX && this.vari[0].GET_REQUEST_URL_PREFIX != null) {
            let url = this.vari[0].GET_REQUEST_URL_PREFIX;
            let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
            if (rows && rows.length > 0) {
                let params = {
                    "deviceId":      this.currentCritCodeDeviceId,
                    "testName":      rows[0].machineDataTestName,
                    "orderNumber":   this.domain.ipSelectRow.workOrder,
                    "operationCode": this.domain.ipSelectRow.operationCode,
                    "stepOrder":     this.domain.ipSelectRow.stepOrder,
                    "stepOrderSub":  this.domain.ipSelectRow.stepOrderSub,
                    "serialNumber":  rows[0].serialNumber
                };
                let index;
                if (this.customDataMachineFunctioning) {
                    let rows = gridGetSelectedRowsDataAll( this.customDataCalcGridContainer );
                    index = this.customDataCalcGridData.findIndex(row => row.identifier == rows[0].identifier);
                    this.customDataCalcIndex = index;
                } else {
                    index = this.domain.selectedRowIndex;
                }
                if (this.currentCritCodeMachineDataRetrievalMethod == 'S') {
                    this.machineFunction(url, params, index);
                } else if (this.currentCritCodeMachineDataRetrievalMethod == 'P') {
                    this.isInPollingMode = true;
                    this.machineFunction(url, params, index);
                } else if (this.currentCritCodeMachineDataRetrievalMethod == 'A') {
                    this.isInAutoAcceptMode = true;
                    this.autoAcceptMachineStartIndex = this.domain.selectedRowIndex;
                    this.machineFunction(url, params, index);
                }
            }
        } else {
            return;
        }
    }

    machineFunction(url, params, index) {
        if (this.isInAutoAcceptMode) {
            if ((isNullOrEmpty(this.domain.ipInspectInspectionGridData[index].measure)
            && this.domain.ipInspectInspectionGridData[index].machineDataRetrievalMethod == 'A')
            || this.autoAcceptMachineStartIndex == index) {
                params.deviceId = this.domain.ipInspectInspectionGridData[index].machineDataDeviceId;
                params.testName = this.domain.ipInspectInspectionGridData[index].critCode;
            } else {
                index += 1;
                if (index == this.domain.ipInspectInspectionGridData.length) {
                    index = 0;
                }
                if (index == this.autoAcceptMachineStartIndex) {
                    return;
                }
                this.machineFunction(url, params, index);
                return;
            }
        }

        this.dataService.getInspectMachineFuncResponse(url, params).then(data=>{
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.value) {
                    if (this.isInPollingMode || this.isInAutoAcceptMode
                        || this.currentCritCodeMachineDataRetrievalMethod == 'S') {
                        if (this.customDataMachineFunctioning) {
                            this.machineVariableActual = data.value;
                        } else {
                            this.domain.ipInspectInspectionGridData[index].measure = data.value;
                        }
                        if (this.isInAutoAcceptMode) {
                            this.domain.ipInspectInspectionGridData[index].machineDataChanged = true;
                        }
                        if (!this.isInPollingMode) {
                            if (this.customDataMachineFunctioning) {
                                this.editCustomDataRow = true;
                            } else {
                                this.dataModified();
                            }
                        }
                    }
                    if (this.isInPollingMode) {
                        //this.timeout(() => {
                            if (this.isInPollingMode) {
                                this.machineFunction(url, params, index);
                            }
                       // }, 500);
                    }
                    if (this.isInAutoAcceptMode) {
                        index += 1;
                        if (index == this.domain.ipInspectInspectionGridData.length) {
                            index = 0;
                        }
                        if (index != this.autoAcceptMachineStartIndex) {
                            this.machineFunction(url, params, index);
                        }
                    }
                }
            }
        });
    }

    hideAcceptForMachine() {
        return !(this.isInPollingMode);
    }

    acceptPolingValueForMachineFunction() {
        if (this.customDataMachineFunctioning) {
            this.editCustomDataRow = true;
        } else {
            this.dataModified();
        }
        this.isInPollingMode = false;
    }

    expandInstructions () {
        this.instructionsExpanded = true;
        this.instructionEditorHeight = 700;
        this.resultEditorHeight = 0;
    }

    contractInstructions () {
        this.instructionsExpanded = false;
        this.instructionEditorHeight = 267;
        this.resultEditorHeight = 133;
    }

    expandResultRemarks() {
        this.resultRemarksExpanded = true;
        this.resultEditorHeight = 700;
    }

    contractResultRemarks() {
        this.resultRemarksExpanded = false;
        this.resultEditorHeight = 133;
    }

    getEditorConfigForIns() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = this.instructionEditorHeight;
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        // editorConfig.bindingOptions = {
        //     "value":    'domain.selectedCriteria.instructions',
        //     "readOnly": 'true',
        //     "disabled": 'false',
        //     "height":   'instructionEditorHeight'
        // };
        setHtmlConfigToComponent(this.instructionsCommentsTextEditor, editorConfig);
    }

    getEditorConfigForResult() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = this.resultEditorHeight;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    this.changedMemotext();
                }
            });
        };
        editorConfig.bindingOptions = {
            "value":    'vm.domain.selectedCriteria.result',
            "readOnly": '!vm.getResultTextEditingState()',
            "disabled": 'false',
            "height":   'vm.resultEditorHeight'
        };
        editorConfig.onInitialized = (e) => {
            this.resultEditor = e.component;
        };
        setHtmlConfigToComponent(this.resultsCommentsTextEditor, editorConfig);
    }

    getResultTextEditingState() {
        return this.canEditIP() && !(this.domain.inspectDetails.ipRec.inspStatus == 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp == 'F');
    }

    dataModified() {
        this.domain.setFlagChange(true);
        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.lockedSn != this.domain.inspectDetails.ipRec.ipsn) {
            super.lockRecord(this.domain.inspectDetails.ipRec.ipsn);
        }
    }

    setScreenViewOnly() {
        let gridInstance = getGridInstance( this.ipInspectInspectionGridContainer );
        if (gridInstance) {
            gridInstance.option("editing.allowUpdating", false);
        }
        this.ipInspectInspectiongridCanEdit = false;
        this.faiAttachSettings.isViewOnly = true;
        this.resultRemarksAttachSettings.isViewOnly = true;
        this.instructionEditAttachSettings.isViewOnly = true;
    }

    openSkillLevelOverride() {
        if (this.domain.selectedCriteria) {
            this.findFormLoaded.skillLevelOverrideModal = true;
            // this.timeout(() => {
            //     openSkillLevelOverride(this, 'IP_RESULT', 'IP', this.domain.selectedCriteria.pk);
            // }, 0);
            this.skillLevelOverrideModal.loadComponent().then( (element) => {
                element.setup('IP_RESULT','IP', this.domain.selectedCriteria.pk );
            });
        }
    }

    machineModalClickCancel() {
        this.isInPollingMode = false;
    }

    calculateCellValueForDefectCode(defectCode, businessUnit) {
        if (!this.isNullOrUndefined(this.inspectionData.defectCodeList)) {
            let defectCodeData = this.inspectionData.defectCodeList.filter(item => item.defectCode == defectCode);
            return defectCodeData[0] ? (defectCodeData[0].defectCode + (defectCodeData[0].defLongDesc ? ' - ' + defectCodeData[0].defLongDesc : '')) : '';
        }
    }

    openRecordMeasurementPopUp(rowIndex) {
        let dataGrid = this.dataGrid.getGridInstance();
        let row = dataGrid.getVisibleRows()[rowIndex];
        this.findFormLoaded.critRecordMeasurement = true;
        // to do(arman) will be migrate when <tipcritrecmeasurementspopup> directive migrate.
        // this.timeout(() => {
        //     openCritRecMeasurementPopUp(this, "IP", row.data.attachment, JSON.parse(row.data.charDimProperties));
        // }, 0);
    }

    recordMeasurementPopUpOkClicked(value, charDimProperties) {
        if (value != this.domain.selectedCriteria.measure) {
            this.domain.selectedCriteria.measure = value != null ? value : null;
            this.setHasChanged();
            this.dataModified();
            this.calculatePassFailQty(this.domain.selectedCriteria);
        }
        if (this.domain.selectedCriteria.charDimProperties != charDimProperties) {
            this.domain.selectedCriteria.charDimProperties = charDimProperties;
            this.dataModified();
        }
    }

    loadActionCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A",
        };
        return this.ipInspectInspectService.listActionCodes(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.actionList = data.actionCodeList;
                this.actionList.push("");
                this.actionList.sort();
            }
        });
    }

    loadFindings() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        return this.ipInspectInspectService.listFindingCodes(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.findingList = data.findingCodeList;
                this.findingList.push("");
                this.findingList.sort();
            }
        });
    }
    showWarningForPassFail(e, value, self, key) {
        if (this.ipType.alwPfEdAftMeas == 'P') {
            this.warningMessage = this.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE_SOFT_WARNING");
            this.warningMessage = this.warningMessage.replace("%1%", e.row.data.critCode);
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                e.component.cancelEditData();
                this.isUpDownOrEnterKeyPressed = false;
            });
        } else if (this.ipType.alwPfEdAftMeas == 'M') {
            this.warningMessage = this.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE");
            this.warningMessage = this.warningMessage.replace("%1%", e.row.data.critCode);
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateValue(e, value, self, key);
                } else {
                    e.component.cancelEditData();
                    this.isUpDownOrEnterKeyPressed = false;
                }
            });
        } else {
            this.updateValue(e, value, self, key);
        }
    }

    updateValue(e, value, self, key) {
        if (this.domain.ipInspectInspectionGridData) {
            e.row.data[key] = value;
            this.dataModified();
            this.setHasChanged();
            let modifiedRow = this.domain.ipInspectInspectionGridData.find(({ pk }) => pk === e.row.data.pk);
            if (modifiedRow) {
                modifiedRow["key"] = value;
                this.criteriaStatusUpdate(modifiedRow);
                this.attributeUpdate(modifiedRow);
            }
            this.isUpDownOrEnterKeyPressed = false;
        }
    }

    openAssetUsageEntryModal() {
        openAssetUsageEntry(this, "IP");
    }
}

