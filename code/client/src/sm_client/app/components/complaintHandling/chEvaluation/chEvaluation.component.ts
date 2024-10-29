import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { StateParams } from "@uirouter/core";
import { DxHtmlEditorComponent } from "devextreme-angular/ui/html-editor";
import { ChPwadmin } from "src/sm_client/app/common/dataservice/domain/chPwadmin.model";
import { ChSerialEvaluation } from "src/sm_client/app/common/dataservice/domain/chSerialEvaluation.model";
import { ChSerialMaster } from "src/sm_client/app/common/dataservice/domain/chSerialMaster.model";
import { ChType } from "src/sm_client/app/common/dataservice/domain/ChType.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { ChEvaluationDTO } from "src/sm_client/app/common/dataservice/dto/chEvaluationDTO.model";
import { ChLetterListResponseDTO } from "src/sm_client/app/common/dataservice/dto/chLetterListResponseDTO.model";
import { StandardDispDTO } from "src/sm_client/app/common/dataservice/dto/standardDispDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import { CorrectiveActionFindFormComponent, CorrectiveActionFindFormEvent } from "../../common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component";
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { DefectCodeFindFormComponent, DefectCodeFindFormEvent } from "../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component";
import { StandardTextFindFormOkClickEvent } from "../../common/findFormAngular/standardTextFindForm/standardTextFindForm.component";
import { TipInfoDrilldownComponent } from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiComponent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipQaUiElement, TipQaUiElementId } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { ChTypeDomain } from "../chAdministration/chModuleSetup/chType/chType.domain";
import { ComplaintHandlingDomain, WarningMessageType } from "../complaintHandling.domain";
import { ComplaintHandlingService } from "../complaintHandling.service";
import { ComplaintHandlingCommonController } from "../complaintHandlingCommon.controller";
import { ChEvaluationService } from "./chEvaluation.service";
import lodash from 'lodash';
import $log from 'hlog';
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { ChCostWorkType } from "src/sm_client/app/common/dataservice/domain/chCostWorkType.model";
import { GComplaintCode } from "src/sm_client/app/common/dataservice/domain/gComplaintCode.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { dateToFrmtDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { ChProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/chProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { ChLetterListRequestDTO } from "src/sm_client/app/common/dataservice/dto/chLetterListRequestDTO.model";
import { CorrectiveActionRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionRequestDTO.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { CaLinkedDocumentUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/caLinkedDocumentUpdateRequestDTO.model";
import { isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { isNullOrEmpty } from "../../../utils/objectUtils";

export type ChEvaluationDateTypes = "dateActualReturn";

export interface ChEvaluationExtendedDTO extends Omit<ChEvaluationDTO, ChEvaluationDateTypes> {
    complaintCodeList?: GComplaintCode[];
    costWorkTypeList?:  ChCostWorkType[];
    dateActualReturn?: Date | string;
}

@Component({
    selector: 'ch-evaluation',
    templateUrl: './chEvaluation.html'
})
export class ChEvaluationComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {

    stateName: string;
    previousStateName: string;
    stateParams: StateParams;
    siState: string;
    complaintVisible: boolean;
    chEvaluation: ChEvaluationExtendedDTO;
    chEvaluationOrig: ChEvaluationExtendedDTO;

    standardDispoGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    standardDispGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    serialAssignGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    serialAssignGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    letterListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    letterListGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdContainer: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;

    
    serialAssignGridData: ChSerialEvaluation[];
    serialAssignGridConfig: TipGridConfig<ChSerialEvaluation>;

    serialAssignGridHelper: GridHelper;
    loginIdGridHelper: GridHelper;
    standardDispGridHelper: GridHelper;
    letterListGridHelper: GridHelper;

    sortableOptionsGeneralView : TipUiSortableOptions;
    sortableOptionsStandardView : TipUiSortableOptions;
    sortableOptionsCommentView : TipUiSortableOptions;
    generalView: TipQaUiElement[] = [];
    standardView: TipQaUiElement[] = [];
    commentView: TipQaUiElement[] = [];

    currentNumber: number;
    letterHighest: string;
    chTypeObject: ChType;
    chPwAdmin: ChPwadmin;
    isChNonTraceable: boolean;
    currentLineIndex: number;
    origIdx: number;
    validData: boolean;
    isStatusViewOnly: boolean;
    nextStatusAssignee: string;
    userAcceptedAllWarnings: boolean;
    processClick: boolean;
    creatingCH: boolean;
    oldCaValues: Map<number, string>;
    loginIdGridData: GApprGroupsToLoginRel[];
    loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    assignToTemp: string;
    userClickedOkayForChDescWarning: number[];
    internalUser: boolean;
    textLoadedSet: Set<number>;
    hasDependency: boolean;
    canEditWithoutReverse: boolean;
    canEditThisStatus: boolean;
    dataLoading: boolean;
    savedDataWarningMsgs: WarningMessageType[];
    invalidField: WarningMessageType;
    originalCasn: number;

    standardDispoGridConfig: TipGridConfig<StandardDispDTO>;
    standardDispoGridData: StandardDispDTO[];
    standardDispoModalValue: string;

    letterListGridData: ChLetterListResponseDTO[];
    letterListGridConfig: TipGridConfig<ChLetterListResponseDTO>;

    chStdDisElement: TipQaUiElement;
    commentAttachSettings: TipAttachmentSettings;


    @ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;
    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;


    @ViewChild('serialAssignGrid') serialAssignDataGrid: GridComponent;
    @ViewChild('loginIdGrid') loginIdDataGrid: GridComponent;
    @ViewChild('standardDispGrid') standardDispDataGrid: GridComponent;
    @ViewChild('letterListGrid') letterListDataGrid: GridComponent;
    standardDispoAttachSettings: TipAttachmentSettings;

    @ViewChild('standardDispAttach') standardDispAttachmentComponet: TipAttachmentBarComponent;


    correctiveActionFindFormComponent = new LazyLoadedChildHelper<CorrectiveActionFindFormComponent>();
    
    @ViewChild(CorrectiveActionFindFormComponent) set correctiveActionFindFormInit(element: CorrectiveActionFindFormComponent) {
        this.correctiveActionFindFormComponent.componentSetter(element);
    }

    @ViewChild(TipZoomMemoFormComponent) set zoomMemoFormInit(element: TipZoomMemoFormComponent) {
        this.zoomMemoFormComponent.componentSetter(element);
    }

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownFormInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDownComponent.componentSetter(element);
    }

    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormComponentInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindFormComponent.componentSetter(element);
    }

    defectCodeFindFormComponent = new LazyLoadedChildHelper<DefectCodeFindFormComponent>();
    @ViewChild(DefectCodeFindFormComponent) set defectCodeFindFormInit(element: DefectCodeFindFormComponent) {
        this.defectCodeFindFormComponent.componentSetter(element);
    }

    @ViewChild("standardDispContainer") standardDispContainer: DxHtmlEditorComponent;


    constructor(public chEvaluationService: ChEvaluationService, public domain: ComplaintHandlingDomain, public complainthandlingservice: ComplaintHandlingService, 
        public notificationService: NotificationService, public chTypeDomain: ChTypeDomain, public tipSharedService: TipSharedService) {
        super("chEvaluation", domain, tipSharedService, notificationService, complainthandlingservice, chTypeDomain);   
    }

    
    ngOnInit(): void {
        super.onInit();
        this.domain.updateChType = this.updateChType.bind(this);
        this.chRecord = {};
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.previousStateName = this.tipSharedService.stateInfoService.getPreviousState();
        this.stateParams = this.tipSharedService.uiRouter.globals.params;
        if ( this.domain.getSiStateData() ) {
            this.siState = this.domain.getSiStateData();
        } else {
            this.siState = this.tipSharedService.stateInfoService.getPreviousState();
        }
        this.initiateGridContainerAndGenericNames();
        this.serialAssignGridData = [];
        this.chEvaluation = {};
        this.currentNumber = -1;
        this.letterHighest = '';
        this.processClick = false;
        this.domain.sName = this.lastDotName(this.stateName);
        // this.isProcessVisible = true;
        this.domain.isFromChUIConfig = false;
        if ( this.stateName.includes('chtypeuiconfig') ) {
            this.domain.isFromChUIConfig = true;
            this.domain.clearRecordSpecificDomainData();
            this.domain.setIsStateFromChUIConfig(true);
            this.domain.setChTypeObject(this.chTypeDomain.currentSelectedRecord);
            this.domain.setChType(this.chTypeDomain.currentSelectedRecord.chType);

            this.subscribeToEventQueueService(this.chTypeDomain, "CANCEL_CH_TYPE_CHANGES", () => {
                this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
            });

            this.subscribeToEventQueueService(this.chTypeDomain, "CH_TYPE_RECORD_CHANGED_CHILD", () => {
                this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
            });

            this.subscribeToEventQueueService(this.chTypeDomain, "CH_SHOW_HISTORY_CHANGED", () => {
                this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
            });
        }
        this.creatingCH = false;
        this.oldCaValues = new Map();
        this.userClickedOkayForChDescWarning = [];
        this.domain.defaultContacts = [];
        this.internalUser = this.userData.restrictSupplier ? false : true;
        this.textLoadedSet = new Set();
        this.hasDependency = true;
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" || this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectchcreate" ) {
            this.domain.setChData( this.tipSharedService.angularDataService.getChData() );
            this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
            this.domain.setSiStateData( this.siState );
            this.domain.setSelectedListRow( this.tipSharedService.angularDataService.getChData().chRecord );
            this.domain.selectedListRow.isChViewOnly = false;
        } else if ( this.previousStateName == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult" ) {
            this.domain.setChData( this.stateParams.chData );
            this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
            this.domain.setSelectedListRow( this.domain.getChData().chRecord );
            this.domain.selectedListRow.isChViewOnly = false;
        }

        this.setIsStatusViewOnly( false );
        this.canEditWithoutReverse = false;
        this.canEditThisStatus = false;
        this.domain.isChUpdating = false;

        // $scope.$on( 'tip:logout', () => {
        //     $log.info( "chEvaluation tip:logout" );
        //     this.removeOrAddListeners( false );
        //     var doLogout = this.cleanup( "tip:logout" );
        //     if ( angular.isUndefined( doLogout ) ) {
        //         doLogout = true;
        //     }
        //     if ( doLogout ) {
        //         this.logout( true );
        //     } else {
        //         this.springlogout();
        //     }
        // } );

        let self = this;


        this.subscribeToEventQueueService(this.domain, "CH_RECORD_CHANGED", () => {
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
            // Activate not needed, state.go reloads the page & data already
            // this.activate();
        });

        this.subscribeToEventQueueService(this.chTypeDomain, "RECORD_CHANGED", () => {
            //Called from UI config tab of CH Type Setup
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });

        this.subscribeToEventQueueService(this.domain, "CH_MODIFY_KEY_DATA_UPDATED", () => {
            this.getAllocatedBasedOnLetterForEvaluation();
        });



        this.subscribeToEventQueueService(this.domain, "CH_RECORD_SAVE", () => {
            this.saveCustomElementsData(this.chEvaluation.chLetter);
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_LINKED_CA", () => {
            this.createCa(this.currentNumber);
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_LINKED_NC", () => {
            this.createNc(this.currentNumber);
        });

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_PROCESS", () => {
            this.process();
        })

        this.subscribeToEventQueueService(this.chTypeDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        })

        this.subscribeToEventQueueService(this.domain, "DATA_SEGMENT_ELEMENT_MODIFIED", () => {
            this.dataModified();
        })

        this.subscribeToEventQueueService(this.domain, "STANDARD_TEXT_FIND_FORM_RETURNED", (payload) => {
            let standartTextFindFormEvent: StandardTextFindFormOkClickEvent = payload.payload.event;
            this.standardTextFindFormGridClickOK(standartTextFindFormEvent.memoText, standartTextFindFormEvent.attachmentGrp, standartTextFindFormEvent.attachmentGrpUpdated);
        })

        this.chStdDisElement = {
            "id":         "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardDispoModalValue"
        };

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        })

        this.subscribeToEventQueueService(this.chTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED_BROADCAST", () => {
            this.setLanguageFromUiConfiguration();
        })

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initAttachmentBars();
        this.initGridHelpers();
        this.setEditorConfigForStandardDisp();
        this.loadData( );

        if (this.domain.isFromChUIConfig && this.userData.isWebAdmin) {
            this.adminUiDrawer.handleAdminUIPaneOpenClose("CHIdentificationParentId", false);
        }
        if ( this.vari ) {
            this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        }

        if ( this.stateName.includes('chtypeuiconfig') ) {
            this.setLanguageFromUiConfiguration();
        }
    }

    initGridHelpers(): void {
        this.serialAssignGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.serialAssignGridContainer, this.serialAssignGridGenericName, this.serialAssignDataGrid.getGridInstance());
        this.loginIdGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.loginIdContainer, this.loginIdGridGenericName, this.loginIdDataGrid.getGridInstance());
        this.standardDispGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.standardDispoGridContainer, this.standardDispGridGenericName, this.standardDispDataGrid.getGridInstance());
        this.letterListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.letterListGridContainer, this.letterListGridGenericName, this.letterListDataGrid.getGridInstance());
    }


    initiateGridContainerAndGenericNames(): void {
        this.standardDispoGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_STANDARD_DISP_GRID_CONTAINER;
        this.standardDispGridGenericName =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_STANDARD_DISP_GRID_GENERIC_NAME;
        this.serialAssignGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_SERIAL_ASSIGN_GRID_CONTAINER;
        this.serialAssignGridGenericName =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_SERIAL_ASSIGN_GRID_GENERIC_NAME;
        this.letterListGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_LETTER_LIST_GRID_CONTAINER;
        this.letterListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_LETTER_LIST_GRID_GENERIC_NAME;
        this.loginIdContainer =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_LOGIN_GRID_CONTAINER;
        this.loginIdGridGenericName =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_LOGIN_GRID_GENERIC_NAME;
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "chTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }

        GridHelper.updateGridColumns(this.serialAssignDataGrid, this.chEvaluationService.getSerialAssignGridColumns(this.vari[0]));
    }

    loadData (  ): void {
        // No need to check where it came from, chList always loads current record
        this.dataLoading = true;
        this.chData = this.domain.getChData();
        this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
        this.chRecord = !lodash.isEmpty(this.chData.chRecord) ? this.chData.chRecord : {};
        !lodash.isEmpty(this.chData.chRecord) ? this.chData.chRecord : {};
        this.chTypeObject = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
        this.chPwAdmin = this.domain.getPwadmin();
        this.oldCaValues.clear();
        if (this.chData && this.chData.chEvaluation) {
            for ( let i = 0; i < this.chData.chEvaluation.length; i++ ) {
                // this.oldCaValues.set( i, this.chData.chEvaluation[i].canumber );
                this.chData.chEvaluation[i].isTextRevised = 'F';
                this.chData.chEvaluation[i].isAttachmentRevised = 'F';
            }
        }

        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        if ( ( this.chRecord && this.chRecord.chsn ) || this.domain.getIsStateFromChUIConfig() == true ) {
            this.activate();
        }
        // else {
        //     if (this.domain.isChUpdating || this.domain.isChCreating) {
        //         this.warningMessage = this.vari[0].SAVE_IDENTIFICATION_FIRST;
        //         angular.element( '#warningMessChDiscrep' ).modal( 'show' );
        //     }
        // }
        setTimeout( function () {
            this.dataLoading = false;
        }, 250 );
    }

    activate (): void {
        super.activate();
        this.initUISortingOptions();
        this.loadCHEvaluationData();
    }

    clickOkWarnModal (): void {
        hideModal("#warningMessChDiscrep");
        if ( this.warningMessage == this.vari[0].SAVE_IDENTIFICATION_FIRST ) {
            // this.tipSharedService.uiRouter.stateService.go('app.complainthandling.chidentification');
            // super.navigateToPage( 'chidentification' );
        } else {
            this.doFocus();
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions (): void {
        let self = this;
        this.sortableOptionsCHDrawer = {
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateChType();
            },
            "update": () => {
                uiLayoutUtils.checkValidationType(this.CHDrawerView, this.receiving, this.updateChType.bind(this));
            }
        };

        this.sortableOptionsGeneralView = this.getSortableOptionsProperties(this.generalView, this.updateChType.bind(this));
        this.sortableOptionsStandardView = this.getSortableOptionsProperties(this.standardView, this.updateChType.bind(this));
        this.sortableOptionsCommentView = this.getSortableOptionsProperties(this.commentView, this.updateChType.bind(this));


        if ( !this.userData.isWebAdmin || !this.domain.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            this.sortableOptionsCHDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
            this.sortableOptionsCommentView = {
                "disabled": true
            };
        }
    }

    limitByCHQty(): void {
        if (this.domain.isFromChUIConfig) {
            return;
        }
        let limit = this.chRecord.chQtyCh;
        if ( this.chEvaluation.lineQty > limit) {
            this.chEvaluation.lineQty = limit;
        }
        if ( isNaN(this.chEvaluation.lineQty) || this.chEvaluation.lineQty < 0 ) {
            this.chEvaluation.lineQty = null;
        }
    }

    initAttachmentBars (): void {
        this.commentAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.commentAttachSettings );
    }

    setEmptyDataSourceIfNullAndDefaultValues ( generalView: TipQaUiElement[], standardView: TipQaUiElement[], commentView: TipQaUiElement[], CHDrawerView: TipQaUiElement[] ): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( generalView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( standardView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( commentView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( CHDrawerView );
    }

    dataModified (): void {
        if ( this.chRecord.chsn ) {
            this.domain.isChUpdating = true;
            //Lock the record
            super.lockChRecord(this.chRecord.chsn);
        }
    }

    drilldownRevisedBy () {
        if (this.domain.isFromChUIConfig) {
            return;
        }
        this.showInfoDrillDown(this.vari[0].REVISED_BY, {
            drilldownType:  INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.chEvaluation.whoModified,
            businessUnit: this.chEvaluation.businessUnit
        });
    }

    openCaNumberFindForm(): void {
        this.correctiveActionFindFormComponent.loadComponent().then(correctiveActionFindForm => {
            //TODO: check
            correctiveActionFindForm.showFindForm("CA");
        })
        // openCorrectiveActionFindForm(this, 'CA', null);
    }

    correctiveActionFindFormGridClickOK ( rows: CorrectiveActionFindFormEvent ) {
        if ( lodash.size(rows) > 0 && rows[0].casn && this.chEvaluation.casn != rows[0].casn) {
            this.chEvaluation.casn = rows[0].casn;
            this.dataModified();
        }
    }

    defaultUiFields (): void {
        this.CHDrawerView = [

        ];
        this.generalView = [
            {
                "id":             "chLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.chEvaluation,
                "dataSourceName": "chEvaluation",
                "bindValue":      "chLetter",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this,
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "lineQty",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.chEvaluation,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "lineQty",
                "drawRedBorder":           false,
                "numMinValue":             0,
                "ngBlurEvent":            this.limitByCHQty.bind(this),
                "ngChangeEvent":          this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY"
            }
        ];

        this.standardView = [
            {
                "id":                      "complaintValid",
                "elementType":             "checkbox",
                "displayLabelID":          "COMPLAINT_VERIFIED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chEvaluation,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "complaintValid",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMPLAINT_VERIFIED"
            },
            {
                "id":                      "dateActualReturn",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_ACTUAL_RETURN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chEvaluation,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "dateActualReturn",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_ACTUAL_RETURN"
            },
            {
                "id":                      "complaintCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "COMPLAINT_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.chEvaluation,
                "dataSourceName":          "chEvaluation",
                "dropdownselection":       "complaintCodeList",
                "bindValue":               "complaintCode",
                "codePropertyName":        "complaintCode",
                "descriptionPropertyName": "complaintDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "COMPLAINT_CODE"
            },
            {
                "id":                      "costWorkType",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "COST_WORK_TYPE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.chEvaluation,
                "dataSourceName":          "chEvaluation",
                "dropdownselection":       "costWorkTypeList",
                "bindValue":               "costWorkType",
                "codePropertyName":        "costWorkType",
                "descriptionPropertyName": "costWorkTypeDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COST_WORK_TYPE"
            },
            {
                "id":                      "returnAuthNumber",
                "elementType":             "input",
                "displayLabelID":          "RMA_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chEvaluation,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "returnAuthNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RMA_NUMBER"
            },
            {
                "id":                      "rplSalesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "REPLACEMENT_SALES_ORDER_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chEvaluation,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "rplSalesOrderNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REPLACEMENT_SALES_ORDER_NUMBER"
            },
            {
                "id":                      "defectCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "DEFECT_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chEvaluation,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "defectCode",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":           this.openDefectFindFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DEFECT_CODE"
            },
            {
                "id":                    "casn",
                "elementType":           "searchableinput",
                "displayLabelID":        "CANUMBER",
                "isVisible":             true,
                "isReadOnly":            true,
                "dataSourceName":        "chEvaluation",
                "dataSource":              this.chEvaluation,
                "bindValue":             "casn",
                "ngChangeEvent":         this.dataModified.bind(this),
                "externalLinkEvent":     this.navigateToCorrectiveAction.bind(this),
                "ngClickEvent":          this.openCaNumberFindForm.bind(this),
                "helpdoc_key":           "CA_NUMBER"
            },
            {
                "id":             "caStatus",
                "elementType":    "input",
                "displayLabelID": "CA_STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":              this.chEvaluation,
                "dataSourceName": "chEvaluation",
                "bindValue":      "caStatus",
                "helpdoc_key":    "CA_STATUS"
            },
            {
                "id":                    "ncsn",
                "elementType":           "input",
                "displayLabelID":        "NCNUMBER",
                "isVisible":             true,
                "isReadOnly":            true,
                "dataSource":              this.chEvaluation,
                "dataSourceName":        "chEvaluation",
                "bindValue":             "ncsn",
                "externalLinkEvent":     this.navigateToNonconformance.bind(this),
                "helpdoc_key":           "NC_NUMBER"
            },
            {
                "id":             "ncStatus",
                "elementType":    "input",
                "displayLabelID": "NC_STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.chEvaluation,
                "dataSourceName": "chEvaluation",
                "bindValue":      "ncStatus",
                "helpdoc_key":    "NC_STATUS"
            }
        ];

        this.commentView = [
            {
                "id":                      "commentsText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12 col-md-12',
                "dataSource":              this.chEvaluation,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "commentsText",
                "attachmentSettings":      this.commentAttachSettings,
                "attachmentSaveEvent":     this.saveCommentAttachments.bind(this),
                "ngChangeEvent":           this.updateCommentsText.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForChEvaluation.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            },
        ];

        if ( !this.userData.isWebAdmin || !this.domain.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            uiLayoutUtils.disableValidationIcons(this.generalView);
            uiLayoutUtils.disableValidationIcons(this.standardView);
            uiLayoutUtils.disableValidationIcons(this.commentView);
        }

        if (this.domain.isFromChUIConfig && this.chTypeDomain) {
            [ ...this.generalView,
                ...this.standardView,
                ...this.commentView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.chTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.chTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    loadCHEvaluationData (): void {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen (): void {
        if ( this.domain.isFromChUIConfig == false ) {
            // this.chEvaluationData = this.domain.getChData();
            if ( this.chRecord.chSerials == 'T' || this.chRecord.chLotControlled == 'T' ) {
                this.loadSerialAssignGridWithData();
            }
            this.chEvaluation = this.getChEvaluation( 0 ) ;
            // this.checkModifyChEvaluation();    //TODO - Rework
            // this.formatDate();
            if ( !this.objectIsEmpty( this.chEvaluation ) ) {
                this.currentNumber = 0;
                this.letterHighest = this.getHighestChEvaluation().chLetter;
                this.chEvaluationOrig = lodash.cloneDeep( this.chEvaluation );
                this.getAllocatedBasedOnLetterForEvaluation();
            } else {
                //Create one if no letter exist
                this.currentNumber = -1;
                this.creatingCH = true;
            }
        }
        this.formatDate();
        this.loadUILayoutForChEvaluation();
    }

    populateCodes (): void {
        if ( !super.objectIsEmpty( this.chEvaluation ) ) {
            this.chEvaluation.complaintCodeList = this.chData.complaintCodes;
            this.chEvaluation.costWorkTypeList = this.chData.chCostWorkType;
            if (this.chEvaluation.complaintCodeList) {
                this.chEvaluation.complaintCodeList.sort((a, b) => (a.complaintCode > b.complaintCode) ? 1 : -1);
            }
            if (this.chEvaluation.costWorkTypeList) {
                this.chEvaluation.costWorkTypeList.sort((a, b) => (a.costWorkType > b.costWorkType) ? 1 : -1);
            }
            let emptyWorkType = {
                "costWorkType":     "",
                "costWorkTypeDesc": " "
            };
            this.chEvaluation.costWorkTypeList.splice(0, 0, emptyWorkType);
        }
    }

    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string): void {
        // this.lookUpUIElementById.get(element).isReadOnly = (readOnlyValue == 'T' || this.getIsStatusViewOnly())? true : false;
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse));
        }
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessForChType;
        //If field is disabled then move that field to side drawer instead of hiding it completely
        if ( validateValue == 'D' ) {
            let alreadyHidden = false;
            for (let i = 0; i < this.CHDrawerView.length; i++) {
                let hiddenElement = this.CHDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById.get(element).isVisible = true;
                }
            }
            if ( !alreadyHidden ) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = lodash.cloneDeep(this.lookUpUIElementById.get(element));
                this.lookUpUIElementById.delete(element);
                elmentToMove.isVisible = true;
                this.generalView = this.generalView.filter(function(el) {
                    return el.id != element;
                });
                this.standardView = this.standardView.filter(function(el) {
                    return el.id != element;
                });
                this.commentView = this.commentView.filter(function(el) {
                    return el.id != element;
                });
                this.CHDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields(): void {
        if (this.lookUpUIElementById) {
            this.setElementState("complaintCode", "F", this.chTypeObject.complaintValidate, "F");
            this.setElementState("costWorkType", "F", "O", this.chTypeObject.forceCostWorkType);
            this.setElementState("defectCode", "F", "O", this.chTypeObject.reqDefectCode);
            this.setElementState("returnAuthNumber", "F", "O", this.chTypeObject.reqRmaNumber);
            this.setElementState("casn", this.chTypeObject.chTypeExt.allowAssociationExistingCa == "T" ? "F" : "T", "O", "F");
            if ( !isNullOrUndefined(this.chRecord) && Object.keys(this.chRecord).length > 0 ) {
                //this.chRecord.chSerials is undefined so isChNonTraceable is set to False 
                //leading to ncFieldsVisible to be D and that is what hiding ncStatus and Ncsn
                this.isChNonTraceable = this.chRecord.chSerials == 'F';
                let ncFieldsVisible = this.isChNonTraceable ? "O" : "D";
                this.setElementState("ncsn", "T", ncFieldsVisible, "F");
                this.setElementState("ncStatus", "T", ncFieldsVisible, "F");
            }
        } else {
            setTimeout(() => this.enableDisableFields());
        }
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setScreenViewOnly();
    }

    /**When user click on validation icons for ChType setup, it doesn't update the actual value in ChType object. So we have to manualy update the ChType in domain object */
    updateChType( ): void {
        if (this.chTypeDomain && !this.chTypeDomain.isScreenReadOnly) {
            this.updateCustomElementValidations();
            this.chTypeObject.complaintValidate = this.lookUpUIElementById.get("complaintCode").validationType;
            this.chTypeObject.forceCostWorkType = this.lookUpUIElementById.get("costWorkType").forceRequired ? "T" : "F";
            this.chTypeObject.reqDefectCode = this.lookUpUIElementById.get("defectCode").forceRequired ? "T" : "F";
            this.chTypeObject.reqRmaNumber = this.lookUpUIElementById.get("returnAuthNumber").forceRequired ? "T" : "F";
            this.chTypeDomain.recordEdited = true;
        }
    }

    getCombinedArrayOfAllSection(): TipQaUiElement[][] {
        return [ this.generalView, this.standardView, this.commentView, this.CHDrawerView ];
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection: TipQaUiElement[][] = this.getCombinedArrayOfAllSection();
        uiLayoutUtils.activateTypeCodeSetup( combinedArrayOfAllSection );
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the chType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        uiLayoutUtils.assignTypeCodeChangeEvent( this.getCombinedArrayOfAllSection(), this.updateChType.bind(this) );
    }

    isNullOrEmpty ( field: any ): boolean {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    getDefaultContacts (): void {
        if ( this.chRecord && this.chRecord.chSupplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     this.isNullOrEmpty( this.chRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };
            this.complainthandlingservice.getSupplierDefaultContacts( params ).subscribe( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage("VIEW_PERSON_APPR_GRP"), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.defaultContacts = [];
                    if ( data.contactList.length > 0 ) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if ( data.contactList[1] ) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    process (): void {
        this.processClick = true;
        this.saveCustomElementsData(this.chEvaluation.chLetter);
        this.validateChEvaluationData().then( () => {
            this.saveData().then( () => {
                this.validateQty().then( () => {
                    this.processToNextChStatus();
                }, () => {
                } );
            } );
        }, () => {
        } );
    }

    clickWarningYes (): void {
        if ( this.focusId == "commentsText" ) {
            this.userClickedOkayForChDescWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.get("commentsText").drawRedBorder = false;
        }

        hideModal("#warningMessYesNoChDiscrep");
        this.focusId = '';
        this.validateChEvaluationDataWithoutMemos().then( () => {
            this.saveData().then( () => {
            } );
        }, () => {
        } );
    }

    clickWarningNo (): void {
        if ( this.focusId == "commentsText" ) {
            let index = this.userClickedOkayForChDescWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForChDescWarning.splice( index, 1 );
            }
        }

        hideModal("#warningMessYesNoChDiscrep");
        this.doFocus();
    }

    clickWarningYesValidation(): void {
        // if (this.addingAssociatedWO) {
        //     this.deleteAssocWOClickYes();
        // } else {
        let index = this.savedDataWarningMsgs.indexOf(this.invalidField);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        hideModal("#warningMessYesNoValidation");
        this.showNextWarningMessage();
        // }
    }

    clickWarningNoValidation(): void {
        hideModal("#warningMessYesNoValidation");
        this.doFocus();
    }

    doFocus (): void {
        if ( this.focusId ) { //set focus for validation.
            setTimeout( () => {
                $( '#' + this.focusId ).focus();
                this.focusId = "";
            }, 1 );
        }
    }

    isRequired ( element: TipQaUiElementId, value: any, message: string ): boolean {
        $log.info( "isValidField" );
        if ( this.lookUpUIElementById.get(element).isRequired && this.isNullOrEmpty( value ) ) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            this.warningMessage = message + ": " + this.chEvaluation.chLetter;
            this.focusId = element as string;
            showModal("#warningMessChDiscrep");
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            return false;
        }
    }

    isRequiredQty ( element: TipQaUiElementId, value: any, message: string ): boolean {
        $log.info( "isRequiredQty" );
        if ( this.lookUpUIElementById.get(element).isRequired && ( this.isNullOrEmpty( value ) || value <= 0 ) ) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            this.warningMessage = message + ": " + this.chEvaluation.chLetter;
            this.focusId = element as string;
            showModal("#warningMessChDiscrep");
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate (): void {
        //if ( this.currentNumber != this.origIdx ) {
        this.updateViews();
        //}
    }

    // Need memos loaded so we can do validation correctly
    preloadAllMemos (): Promise<any> {
        var promiseList = [];
        for ( let i = 0; i < this.chData.chEvaluation.length;i++ ) {
            let promise = this.loadMemosForLine( i );
            promiseList.push( promise );
        }

        return Promise.all( promiseList ).then( function () {
            return [];
        } );
    }

    validateChEvaluationData (): Promise<any> {
        this.origIdx = this.currentNumber;
        let promise1 = this.preloadAllMemos();
        return new Promise<any>((resolve, reject) => {
            promise1.then( () => {
                this.validateChEvaluationRequired( 0, resolve, reject );
            }, () => {
                reject("chEvaluation not valid");
            } );
        });
    }

    validateChEvaluationDataWithoutMemos (): Promise<any> {
        this.origIdx = this.currentNumber;
        return new Promise<any>((resolve, reject) => {
            setTimeout( () => {
                this.validateChEvaluationRequired( 0, resolve, reject );
            },  1 );
        })
    }

    validateChEvaluationRequired ( index: number, resolve: Function, reject: Function ): void {
        if ( index < this.chData.chEvaluation.length ) {
            this.currentNumber = index;
            this.chEvaluation = this.getChEvaluation( index );
            if ( this.isRequired( "costWorkType", this.chEvaluation.costWorkType, this.vari[0].ENTER_VALID_COST_WORK_TYPE ) ) {
                // this.checkModifyChEvaluation();
                reject( "chEvaluation validation failed" );
                return;
            }
            if ( this.isRequired( "returnAuthNumber", this.chEvaluation.returnAuthNumber, this.vari[0].ENTER_VALID_RMA_NUMBER ) ) {
                // this.checkModifyChEvaluation();
                reject( "chEvaluation validation failed" );
                return;
            }
            if ( this.isRequired( "defectCode", this.chEvaluation.defectCode, this.vari[0].ENTER_VALID_DEFECT_CODE ) ) {
                // this.checkModifyChProductComplaint();
                reject( "chEvaluation validation failed" );
                return;
            }
            if ( this.chEvaluation.complaintValid == "F" && this.isNullOrEmpty(this.chEvaluation.commentsText) ) {
                // this.checkModifyChEvaluation();
                this.warningMessage = this.vari[0].ENTER_COMMENT_TO_PROCEED_WITHOUT_VERIFY + ": " + this.chEvaluation.chLetter;
                this.focusId = "commentsText";
                showModal("#warningMessChDiscrep");
                this.checkViewUpdate();
                reject( "chEvaluation validation failed" );
                return;
            }

            if ( this.isRequired( "commentsText", this.chEvaluation.commentsText, this.vari[0].CH_DESC_REQUIRED ) ) {
                reject( "chEvaluation validation failed" );
                return;
            } else if ( this.chTypeObject.mustEnterNonconformDesc == "M" && lodash.isEmpty( this.chEvaluation.commentsText ) ) {
                if ( !this.userClickedOkayForChDescWarning.includes( index ) ) {
                    this.lookUpUIElementById.get("commentsText").drawRedBorder = true;
                    this.warningMessage = this.getVariMessage("CH_DESC_NOT_ENTERED")+ ": " + this.chEvaluation.chLetter;
                    this.currentLineIndex = index;
                    this.focusId = "commentsText";
                    showModal("#warningMessYesNoChDiscrep");
                    // this.checkModifyChEvaluation();    //TODO
                    this.checkViewUpdate();
                    reject( "chEvaluation validation failed" );
                    return;
                }
            }
            if(!this.validateRequiredFields()){
                reject( "chEvaluation validation failed" );
                return;
            }

            this.validateChEvaluationRequired( index + 1, resolve, reject );
        } else {
            this.loadSavedChEvaluation(resolve);
        }
    }

    loadSavedChEvaluation(resolve: Function): void {
        // let previousLetter = lodash.cloneDeep(this.chEvaluation.chLetter);
        this.currentNumber = this.origIdx;
        this.chEvaluation = this.getChEvaluation( this.currentNumber );
        // if( previousLetter != this.chEvaluation.chLetter ) {
        this.loadCustomElementsData(this.chEvaluation.chLetter);
        // }
        // this.checkModifyChEvaluation();   ////TODO
        this.updateViews();
        resolve( [] );
    }

    validateQty (): Promise<any> {
        return new Promise<any>((resolve, reject) => {
            let chlinesQtyTotal = 0;
            if ( this.chRecord.chSerials != 'T' ) {
                //Do this for lot controlled and non serialized
                for ( let i = 0; i < this.chData.chEvaluation.length;i++ ) {
                    chlinesQtyTotal = chlinesQtyTotal + this.chData.chEvaluation[i].lineQty;
                }
                if ( chlinesQtyTotal < this.chRecord.chQtyCh ) {
                    this.warningMessage = this.getVariMessage("QTY_DO_NOT_MATCH");
                    showModal("#warningMessChDiscrep");
                    reject( "qty not valid" );
                } else {
                    resolve( [] );
                }
            } else if ( this.chRecord.chSerials == 'T' ) {
                //Do this for serialized
                let params = {
                    "chsn":         this.chRecord.chsn,
                    "businessUnit": this.userData.businessUnit
                };
                this.chEvaluationService.validateSerialAllotment( params )
                    .subscribe( data =>{
                        if ( data.message ) {
                            this.warningMessage = data.avaliableSerialNums + " " + this.vari[0].UNASSIGNED_SERIAL_NUMS + " " + data.unassignedSerialNums + " " + this.vari[0].NOT_ALLOCATED;
                            showModal("#warningMessChDiscrep");
                            reject( "serial allotment not valid" );
                        } else {
                            resolve( [] );
                        }
                    } );
            } else {
                resolve( [] );
            }
        })
    }

    saveData ( cleanup?: boolean , currentNumber? : number) {
        let self = this;

        if ( this.chRecord.chsn && this.chData.chEvaluation.length > 0 ) {
            let chEvaluationList = lodash.cloneDeep( this.chData.chEvaluation );
            for ( let i = 0; i < chEvaluationList.length; i++ ) {
                chEvaluationList[i].dateActualReturn = dateToFrmtDate( chEvaluationList[i].dateActualReturn );
                chEvaluationList[i].canRemoveCa = true;
                chEvaluationList[i].costWorkType = chEvaluationList[i].costWorkType ? chEvaluationList[i].costWorkType : null;
            }

            let params = {
                "chEvaluation": chEvaluationList,
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.chRecord.businessUnit,
                "loginId":      this.userData.loginId
            };
            if ( cleanup ) {
                super.saveAndCleanup( params, cleanup );
                return Promise.resolve( [] );
            } else {
                this.updateMemosTextForLetter();
                return firstValueFrom(this.chEvaluationService.saveChEvaluation( params ))
                    .then( data => {
                        console.log( 'Received: ', data );
                        let message = data.message;
                        if ( message ) {
                            this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.updateDmWhereUsedList();
                            let casn = this.chEvaluation.casn;
                            let chProductComplaint = this.getChProductComplaint(this.currentNumber);
                            chProductComplaint.product.casn = casn;
                            self.chData.chEvaluation = data.chEvaluation;
                            self.chEvaluation = self.getChEvaluation( self.currentNumber );
                            self.chEvaluation.casn = casn;
                            self.resetMemoTextFlags();
                            // this.checkModifyChEvaluation();   //TODO - Need to implement
                            self.dataLoading = true;
                            this.updateCaDocument();
                            this.chDataWasSaved();
                            this.textLoadedSet.clear();
                            self.updateViews();
                            setTimeout( function () {
                                self.dataLoading = false;
                            }, 250 );
                            if ( !self.processClick ) {
                                self.checkFromState();
                            }
                            let ncsnRecord:any = {};
                            let chEvaluationTemp:any = {};
                            let ncsn:any = {};
                            if(!isNullOrUndefined(currentNumber) && currentNumber >= 0){
                                chEvaluationTemp = this.getChEvaluation(currentNumber);
                            }else if(isNullOrUndefined(currentNumber)){
                                chEvaluationTemp = this.chEvaluation;
                            }
                            if(this.serialAssignGridData.length > 0){
                                ncsnRecord = this.serialAssignGridData.find(obj => obj.chLetter == chEvaluationTemp.chLetter);
                                ncsn = ncsnRecord?.ncsn;
                            }
                            if(this.chRecord?.chSerials == 'F' && this.serialAssignGridData?.length == 0)
                            {
                                ncsn = chEvaluationTemp.ncsn;
                            } 
                            if (chEvaluationTemp.complaintValid == "T" && (isNullOrEmpty(ncsn) || isNullOrUndefined(ncsn)) && this.chTypeObject.reqNcIfValid == "T" && this.chTypeObject.usingNcTrace == "T" ) {
                                if(!isNullOrUndefined(currentNumber) && currentNumber >= 0){
                                    self.createNc(currentNumber);
                                }else{
                                    self.createNc(self.currentNumber);
                                }   
                            }
                            this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
                        }
                        return [];
                    } );
            }
        } else {
            return Promise.resolve( [] );
        }
    }

    checkFromState (): void {
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
            this.tipSharedService.uiRouter.stateService.go( 'app.sourceinspection.sourceresults' );
        } else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
            this.tipSharedService.uiRouter.stateService.go( 'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate' );
        } else if ( this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult" ) {
            this.tipSharedService.uiRouter.stateService.go( 'app.shopfloorexecution.sfeipinspect.sfeipinspectresult' );
        }
    }

    isElementValid(element: TipQaUiElement): void {
        $log.info("isElementValid --> " + element);

        if (element.isRequired && element.isCustomElement && this.customElementData && ((element.elementType == 'checkbox' && this.customElementData[element.bindValue] == 'F')
         || this.isNullOrEmpty(this.customElementData[element.bindValue]))) { 
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                this.warningMessage = this.warningMessage.replace("%1%", element.label ? element.label : this.vari[0][element.displayLabelID]);
                this.focusId = element.id as string;
            }
        } else {
            this.lookUpUIElementById.get(element.id).drawRedBorder = false;
        }
    }

    validateRequiredFields(): boolean {
        this.validData = true;
        this.focusId = "";

        this.generalView.forEach( (element) => {
            this.isElementValid(element);
        });

        this.standardView.forEach( (element) => {
            this.isElementValid(element);
        });

        this.commentView.forEach( (element) => {
            this.isElementValid(element);
        });

        if (!this.validData) {
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    processToNextChStatus (): void {
        let self = this;
        let params: ChProcessToNextStatusRequestDTO = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.chEvaluationService.getNextStatusAssignTo( params ).subscribe( data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( lodash.size(data.approvalGroup) > 0 ) {
                    self.nextStatusAssignee = data.approvalGroup;
                    if ( self.nextStatusAssignee === self.nextStatusAssignee.toLowerCase() ) {
                        self.chRecord.chWhoResp = self.nextStatusAssignee;
                        self.processToNextStatus();
                    } else {
                        let params2: ApprovalGroupRequestDTO = {
                            "businessUnit":  self.userData.businessUnit,
                            "approvalGroup": self.nextStatusAssignee
                        };
                        self.chEvaluationService.getApprovalData( params2 )
                            .subscribe( result => {
                                if ( result.message ) {
                                    this.messageDialogBoxService.show(this.getVariMessage(result.message), MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.loginIdGridData = result.loginIdList;
                                    if ( lodash.size(self.loginIdGridData) > 0 ) {
                                        self.loginIdGridConfig = self.getLoginIdGridConfig();
                                        showModal("#loginIdModal");
                                    } else {
                                        self.chRecord.chWhoResp = result.approvalGroup;
                                        self.processToNextStatus();
                                    }
                                }
                            } );
                    }
                } else {
                    self.processToNextStatus();
                }
            }
        } );
    }

    loginIdModalClickOk (): void {
        this.chRecord.chWhoResp = this.assignToTemp;
        hideModal("#loginIdModal");
        this.processToNextStatus();
    }

    loginIdModalClickCancel (): void {
        this.assignToTemp = null;
        hideModal("#loginIdModal");
    }

    processToNextStatus (): void {
        let self = this;

        let params: ChProcessToNextStatusRequestDTO = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "chWhoResp":                  this.chRecord.chWhoResp,
            "userAcceptedAllWarnings":    this.userAcceptedAllWarnings
        };
        this.chEvaluationService.processToNextChStatus( params )
            .subscribe( data =>{
                if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    this.handleValidationErrors(data.message);
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.messageDialogBoxService.show(this.getVariMessage("IP_MOD_LINK_CAN_NOT_BE_COMPLETED"), MESSAGE_DIALOG_BOX.OK);
                    }
                    if ( data.isCreateApprovalGroup ) {
                        this.domain.thisContext = this;
                        this.domain.reassignFindFormSettings = {
                            fromModule: "CH_APPROVALS"
                        }
                        this.domain.reassignFindFormComponent.loadComponent().then(reassignFindForm => {
                            this.isCreateApprovalGroup = data.isCreateApprovalGroup;
                            reassignFindForm.showPersonApprovalFindForm();
                        })
                    } else {
                        let reqParams: ChRecordGetRequestDTO = {
                            "chnumber":       data.chRecord.chnumber,
                            "loginId":        self.userData.loginId,
                            "businessUnit":   self.userData.businessUnit,
                            "chsn":           data.chRecord.chsn,
                            "securityGroups": self.userData.securityGroups
                        };
                        self.chEvaluationService.getChRecord( reqParams )
                            .subscribe( chData => {
                                if ( chData.message ) {
                                    this.messageDialogBoxService.show(this.getVariMessage(chData.message), MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.domain.setChData( chData );
                                    this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
                                    self.chRecord = chData.chRecord;
                                    this.updateWithChRecord(this.chRecord);
                                    // this.eraseRedBorders();
                                    this.userAcceptedAllWarnings = false;
                                    self.domain.setHighestLetter( self.letterHighest );
                                    if ( self.chRecord.chStatus == 'SPR' || self.chRecord.chStatus == 'WPD' ) {
                                        // this.tipSharedService.uiRouter.stateService.go('app.complainthandling.chevaluation', {}, {reload: true});
                                        super.navigateToPage( 'chevaluation', {}, true );
                                    } else {
                                        self.changeState();
                                    }
                                    if ( self.userData.restrictSupplier ) {
                                        self.getDefaultContacts();
                                    }
                                }
                            } );
                    }
                }
            } );
    }

    handleValidationErrors(message: string): void {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str: string = "";
            let errorMsg: string = "";
            let letterHavingError = null;
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    this.validData = false;

                    this.lookUpUIElementById.get(errors[i].fieldName).drawRedBorder = true;
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById.get(errors[i].fieldName).displayLabelID]) + '\n';
                    if (this.focusId == "") {
                        this.focusId = errors[i].fieldName;
                        letterHavingError = errors[i].letter;
                    }
                } else {
                    this.savedDataWarningMsgs.push({ "fieldName": errors[i].fieldName, "letter": errors[i].letter });
                }
            }

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                //Show the letter where validation failed
                this.currentLineIndex = this.getNumberFromLetter(letterHavingError);
                this.currentNumber = lodash.cloneDeep(this.currentLineIndex);
                this.chEvaluation = this.getChEvaluation( this.currentNumber );
                this.checkViewUpdate();
            } else {
                // If there are Warnings, user must accept them to continue
                if ( lodash.size(this.savedDataWarningMsgs) > 0) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage(): boolean {
        if ( lodash.size(this.savedDataWarningMsgs) > 0) {
            this.invalidField = this.savedDataWarningMsgs[0];
            //Show the letter where validation failed
            this.currentLineIndex = this.getNumberFromLetter(this.invalidField.letter);
            this.currentNumber = lodash.cloneDeep(this.currentLineIndex);
            this.chEvaluation = this.getChEvaluation( this.currentNumber );
            this.checkViewUpdate();
            this.focusId = this.invalidField.fieldName;
            this.warningMessage = this.vari[0].YES_NO_VARIABLE;
            this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][this.lookUpUIElementById.get(this.invalidField.fieldName).displayLabelID]);
            showModal("#warningMessYesNoValidation");
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.process();
            return true;
        }
    }

    changeState (): void {
        $log.info ( 'changeState from ' + this.chRecord.chStatus );
        if ( this.chRecord.chStatus == 'WE' ) {
            // this.tipSharedService.uiRouter.stateService.go('app.complainthandling.chcausecorrectiveaction');
            let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyEvalPop == 'T' && this.chTypeObject.typeEvalPopup == 83) : false;
            super.navigateToPage('chevaluation', { "autoDisplayPopup83": isAutoDisplayPopup83 });
        } else if ( this.chRecord.chStatus == 'WCA' ) {
            // this.tipSharedService.uiRouter.stateService.go('app.complainthandling.chcausecorrectiveaction');
            let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyCaPop == 'T' && this.chTypeObject.typeCaPopup == 83) : false;
            super.navigateToPage( 'chcausecorrectiveaction' , { "autoDisplayPopup83": isAutoDisplayPopup83 });
        } else if ( this.chRecord.chStatus == 'WA' ) {
            // this.tipSharedService.uiRouter.stateService.go('app.complainthandling.chevaluation', {}, {reload: true});
            super.navigateToPage( 'chapprovals', {}, true );
        }  else if ( this.chRecord.chStatus == 'WCL' || this.chRecord.chStatus == 'CLS' ) {
            // this.tipSharedService.uiRouter.stateService.go('app.complainthandling.chclosure');
            let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyClsPop == 'T' && this.chTypeObject.typeClsPopup == 83 && this.chRecord.chStatus == 'WCL') : false;
            super.navigateToPage( 'chclosure' , { "autoDisplayPopup83": isAutoDisplayPopup83 });
        }
    }

    setActiveRecord ( index: number, previousIndex?: number ): void {
        this.currentNumber = index;
        this.userClickedOkayForChDescWarning = [];

        // No need to hit the server if we can't edit the data
        if ( this.isStatusViewOnly ) {
            this.chEvaluation = this.getChEvaluation( index );
            this.loadCustomElementsData(this.chEvaluation.chLetter);
            // this.checkModifyChEvaluation();    ////TODO - Need to implement
            this.getAllocatedBasedOnLetterForEvaluation();
        } else {
            // this.saveDataWhenNavigateLatters().then(data => {
            //this.validateChEvaluationData( () => {
            this.saveData(false, previousIndex).then( () => {
                this.chEvaluation = this.getChEvaluation( index );
                this.loadCustomElementsData(this.chEvaluation.chLetter);
                // this.checkModifyChEvaluation();    //TODO - Need to implement
                this.getAllocatedBasedOnLetterForEvaluation();
            } );
            // }, () => {
            // } );
        }
    }

    clickPrevious (): void {
        // $log.info('clickPrevious');
        if ( this.currentNumber <= 0 ) {
            return;
        }
        let index = this.currentNumber - 1;
        this.setActiveRecord( index, this.currentNumber );
    }

    clickNext (): void {
        // $log.info('clickNext');
        if ( this.currentNumber < 0 || this.currentNumber >= 701 || this.currentNumber >= this.getNumberFromLetter( this.letterHighest ) ) {
            return;
        }
        let index = this.currentNumber + 1;
        this.setActiveRecord( index, this.currentNumber );
    }

    clickFirst (): void {
        // $log.info('clickFirst');
        if ( this.currentNumber <= 0 ) {
            return;
        }
        this.setActiveRecord( 0 , this.currentNumber);
    }

    clickLast (): void {
        $log.info( 'clickLast' );
        if ( this.currentNumber < 0 || this.currentNumber == 701 || this.currentNumber == this.getNumberFromLetter( this.letterHighest ) ) {
            return;
        }
        let index = this.getNumberFromLetter( this.letterHighest );
        this.setActiveRecord( index , this.currentNumber);  
    }

    allowPrev(): boolean {
        return this.currentNumber > 0;
    }

    allowNext(): boolean {
        return this.chData && this.chData.chEvaluation && this.currentNumber  <  this.chData.chEvaluation.length - 1;
    }

    clickCancel (): void {
        $log.info( 'clickCancel' );
        this.chEvaluation = this.chData.chEvaluation[this.currentNumber] = lodash.cloneDeep(this.chEvaluationOrig) as ChEvaluationDTO;
        this.loadCustomElementsData(this.chEvaluation.chLetter);
        // this.checkModifyChEvaluation();    //TODO - Need to implement
        this.updateViews();
    }

    // checkModifyChEvaluation(): void {
    //     if (!lodash.isEmpty(this.chEvaluation)) {
    //         this.hasDependency = true;
    //         this.enableDisableFields();
    //         let params = {
    //             "chsn":         this.chRecord.chsn,
    //             "businessUnit": this.chRecord.businessUnit,
    //             "chLetter":     this.chEvaluation.chLetter
    //         };
    //         this.chEvaluationService.checkModifyChEvaluation(params).then(data => {
    //             this.hasDependency = !data.modifiable;
    //             this.enableDisableFields();
    //         });
    //     } else {
    //         setTimeout(() => checkModifyChEvaluation(), 0);
    //     }
    // }

    getLetterFromNumber ( currentNumber: number ): string {
        if ( currentNumber < 0 ) {
            return '';
        }
        let firstLetter: string = '';
        let secondLetter: string = '';
        if ( currentNumber / 26 < 1 ) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode( ( currentNumber / 26 ) + 64 );
        }
        secondLetter = String.fromCharCode( ( currentNumber % 26 ) + 65 );
        return firstLetter + secondLetter;
    }

    getNumberFromLetter ( letter: string ): number {
        if ( letter.length > 1 ) {
            return ( letter.charCodeAt( 0 ) - 64 ) * 26 + letter.charCodeAt( 1 ) - 65;
        } else {
            return letter.charCodeAt( 0 ) - 65;
        }
    }

    getHighestChEvaluation (): ChEvaluationDTO {
        if ( this.chData.chEvaluation && this.chData.chEvaluation.length > 0 ) {
            let largestChEvaluationIndex = 0;
            for ( let i = 0; i < this.chData.chEvaluation.length; i++ ) {
                if ( this.getNumberFromLetter( this.chData.chEvaluation[i].chLetter ) > this.getNumberFromLetter( this.chData.chEvaluation[largestChEvaluationIndex].chLetter ) ) {
                    largestChEvaluationIndex = i;
                }
            }
            return this.chData.chEvaluation[largestChEvaluationIndex];
        }
        return {};
    }

    objectIsEmpty ( obj: any ): boolean {
        return ( !obj || Object.keys( obj ).length <= 0 );
    }

    updateViews (): void {
        $log.info( 'updateViews' );
        this.chEvaluationOrig = lodash.cloneDeep( this.chEvaluation );
        this.formatDate();
        this.populateCodes();
        this.commentAttachSettings.attachmentGrp = this.chEvaluation.attachmentGrp;
        if (!this.isNullOrEmpty(this.chEvaluation) && !this.domain.isChUpdating) {
            this.getCaDetails();
        }
        let promise1 = this.loadMemosForLine( this.currentNumber );
        promise1.then( () => {
            this.setEmptyDataSourceIfNullAndDefaultValues( this.generalView, this.standardView, this.commentView, this.CHDrawerView );
            this.updateUiElementDataSource();

        } );
    }

    updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = this.getCombinedArrayOfAllSection();
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(): void {
        if (this.chEvaluation && this.chEvaluation) {
            this.chEvaluation.dateActualReturn = this.chEvaluation.dateActualReturn ? frmtDateToDate(this.chEvaluation.dateActualReturn) : null;
        }
    }

    updateMemosTextForLetter (): void {
        for ( let i = 0; i < this.chData.chEvaluation.length; i++ ) {
            if ( this.chData.chEvaluation[i].isTextRevised == 'T' ) {
                this.domain.setMemoText( this.chData.chEvaluation[i].evaluationMtsn, this.chData.chEvaluation[i].commentsText );
            }
        }
    }

    loadMemosForLine ( lineIndex: number ): Promise<any> {
        if ( lineIndex > -1 && this.chData.chEvaluation.length > lineIndex ) {
            let promise1 = this.loadCommentMemoTextForLetter( lineIndex );
            return Promise.all( [ promise1 ] ).then( function () {
                return [];
            } );
        } else {
            return Promise.resolve([]);
        }
    }

    loadCommentMemoTextForLetter ( lineIndex: number ): Promise<any> {
        if ( !this.textLoadedSet.has( lineIndex ) ) {
            this.textLoadedSet.add( lineIndex );
            // ComplaintHandling Description
            let memoTextReqDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.chData.chEvaluation[lineIndex].evaluationMtsn ? this.chData.chEvaluation[lineIndex].evaluationMtsn : 0,
                "businessUnit": this.chData.chEvaluation[lineIndex].businessUnit
            };
            if (this.chData.chEvaluation[lineIndex].isTextRevised !== 'T') {
                let memoText = this.domain.getMemoText( memoTextReqDto.mtsn );

                if ( this.chData.chEvaluation[lineIndex].evaluationMtsn !== 0 && memoText != null ) {
                    this.chData.chEvaluation[lineIndex].commentsText = memoText;
                    return Promise.resolve([]);
                } else {
                    return firstValueFrom(this.chEvaluationService.getMemoText( memoTextReqDto ))
                        .then( data => {
                            if ( data && data.text !== null && data.text !== "" ) {
                                this.chData.chEvaluation[lineIndex].commentsText = data.text;
                                this.domain.setMemoText( memoTextReqDto.mtsn, data.text );
                            }
                            return [];
                        } );
                }
            } else {
                if ( !this.creatingCH ) {
                    if ( this.chTypeObject.autofillChdescWithSummary == 'T' && this.chEvaluation.chLetter == 'A' && !this.chData.chEvaluation[lineIndex].commentsText) {
                        this.chData.chEvaluation[lineIndex].commentsText = this.chRecord.chSummary;
                        this.chData.chEvaluation[lineIndex].isTextRevised = 'T';
                    }
                } else {
                    this.chData.chEvaluation[lineIndex].commentsText = '';
                }
                return Promise.resolve([]);
            }
        } else {
            if ( this.chData.chEvaluation[lineIndex].evaluationMtsn == 0 ) {
                this.chData.chEvaluation[lineIndex].commentsText = this.chEvaluation.commentsText ? this.chEvaluation.commentsText : '';
            }
            return Promise.resolve([]);
        }
    }

    saveCommentAttachments ( attachmentGrp: number ): void {
        this.chEvaluation.attachmentGrp = attachmentGrp;
        this.chEvaluation.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCommentsText (): void {
        this.chEvaluation.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags (): void {
        if ( this.chData.chEvaluation ) {
            for ( let i = 0; i < this.chData.chEvaluation.length; i++ ) {
                this.chData.chEvaluation[i].isTextRevised = 'F';
                this.chData.chEvaluation[i].isAttachmentRevised = 'F';
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly (): void {
        this.setIsStatusViewOnly( true );
        this.commentAttachSettings.isViewOnly = true;
        uiLayoutUtils.setScreenViewOnly( this.getCombinedArrayOfAllSection() );
    }

    setIsStatusViewOnly ( disabled: boolean ): void {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled( !disabled );
        if (this.isStatusViewOnly) {
            if (this.chRecord && this.chRecord.chsn > 0) {
                super.unlockCh(this.chRecord.chsn);
            }
        }
    }

    getIsStatusViewOnly (): boolean {
        return this.isStatusViewOnly;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutForChEvaluation (): void {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all( [ loadCustomElementPromise ] ).then( () => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.chTypeObject.chType,
                "typeRev":      this.chTypeObject.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout( params ).then( result =>{
                if ( result && lodash.isString( result.layoutObject ) ) {
                    let uiLayoutObj = JSON.parse( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.standardView, uiLayoutObj.commentView, uiLayoutObj.adminDrawerView ] );
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap( this.getCombinedArrayOfAllSection() );
                        if ( uiLayoutObj.generalView ) {
                            this.generalView = uiLayoutUtils.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.standardView ) {
                            this.standardView = uiLayoutUtils.mergeUiLayout( uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.commentView ) {
                            this.commentView = uiLayoutUtils.mergeUiLayout( uiLayoutObj.commentView, this.commentView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.adminDrawerView ) {
                            this.CHDrawerView = uiLayoutUtils.mergeUiLayout( uiLayoutObj.adminDrawerView, this.CHDrawerView, allSavedElements, allDefaultElements );
                        }
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + this.chTypeObject.typeCode );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                this.setEmptyDataSourceIfNullAndDefaultValues( this.generalView, this.standardView, this.commentView, this.CHDrawerView );
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( this.getCombinedArrayOfAllSection() );
                this.resetMemoTextFlags();
                super.setHeaderInfo( this.chRecord );
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                if ( this.domain.isFromChUIConfig ) {
                    this.setIsStatusViewOnly( true );
                    this.letterHighest = '';
                } else {
                    let userCanEdit = ( this.domain.userHasEditAccess && this.userCanEditEvaluation()
                                            && this.chRecord && this.chRecord.chStatus
                                            && !this.chData.recordAlreadyLocked && this.domain.relatedChTypeAllowsEdit );
                    this.canEditWithoutReverse = false;
                    this.canEditThisStatus = false;
                    if ( userCanEdit ) {
                        this.canEditThisStatus = ( this.chRecord.chStatus == "WE");
                        if ( !this.canEditThisStatus ) {
                            switch ( this.chRecord.chStatus ) {
                                case "VD":
                                    this.canEditWithoutReverse = false;
                                    break;
                                default:
                                    this.canEditWithoutReverse = ( this.chPwAdmin.alwEditWoRev == 'T' ) ? true : false;
                            }
                        }
                    }
                    let isScreenViewOnly = !userCanEdit || !this.canEditThisStatus || ( this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.chRecord.chWhoResp, this.enums.MODULE_NAME.CH ) );
                    if (isScreenViewOnly) {
                        this.setScreenViewOnly();
                    }
                    if (this.stateParams.autoDisplayPopup83) {
                        this.openPopup83(isScreenViewOnly, this.chRecord, (this.chTypeObject.frcCmpltEvalPop === 'T') ? true : false, this.chEvaluation.chLetter);
                    }
                }
                this.enableDisableFields();

                if (!this.canEditThisRecord(this.chRecord)) {
                    this.setScreenViewOnly();
                }

                if (this.chRecord && this.chRecord.chsn > 0) {
                    this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = generateRecordLockInfoMessage(this.vari, data);
                                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.chRecord);
                            }
                        }
                    });
                }
                if ( this.domain.isFromChUIConfig ) {
                    this.uiConfigSetup(); //Only for ChType maintenance
                } else {
                    this.loadCustomElementsData(this.chEvaluation.chLetter);
                }
            } );
        });
    }

    getAllAttachmentBarSettings (): TipAttachmentSettings[] {
        let attachmentSettingsArray: TipAttachmentSettings[] = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.commentView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration (): void {
        // this.saveChType().then( success => {
        //     if (success) {
        this.domain.setChTypeObject( this.chTypeDomain.currentSelectedRecord );
        this.domain.setChType(this.chTypeDomain.currentSelectedRecord.chType);
        this.chType = this.domain.getChType();
        this.updateRecordsToElementsRelation();
        let chType = this.chTypeObject.chType;
        let typeRev = this.chTypeObject.typeRev;
        let generalView = uiLayoutUtils.getViewWithoutDataSources( this.generalView, true );
        let standardView = uiLayoutUtils.getViewWithoutDataSources( this.standardView, true );
        let commentView = uiLayoutUtils.getViewWithoutDataSources( this.commentView, true );
        let CHDrawerView = uiLayoutUtils.getViewWithoutDataSources( this.CHDrawerView, true );

        let uiLayout = { "generalView": generalView, "standardView": standardView, "commentView": commentView, "adminDrawerView": CHDrawerView };
        let uiLayoutString = JSON.stringify( uiLayout ); //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     chType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result =>{
            if ( result.message ) {
                this.warningMessage = this.getVariMessage("ERROR_SAVING_UI_LAYOUT") + result.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        } );
        //     }
        // });
    }

    getSerialAssignGridConfig (): TipGridConfig<ChSerialEvaluation> {
        let gridConfig : TipGridConfig<ChSerialEvaluation>= GridComponent.getGridDefaultConfig(this.serialAssignGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.chEvaluationService.getSerialAssignGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            e.component.selectRowsByIndexes( [0] );
        };
        // gridConfig['paging'] = {
        //     pageSize: 5
        // }
        gridConfig.height = 300;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };
        return gridConfig;
    }

    showExternalNcLinkOnSerialAssignGrid(ncsn: number): boolean {
        return !isNullOrUndefined(ncsn);
    }

    loadSerialAssignGridWithData (): void {
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData = [];
    }

    /* Trace grid */
    // getTraceGridConfig (): void {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.chEvaluationService.getTraceGridColumns( this.vari[0] );
    //     gridConfig.height = 200;
    //     gridConfig.scrolling = {
    //         "mode": 'infinite'
    //     };
    //     gridConfig.selection = {
    //         "mode": 'multiple'
    //     };
    //     gridConfig.onRowClick = ( e ) => {
    //         $log.info( 'onRowClickForTrace', e );
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             this.setDataToGlobalVar( e );
    //         }
    //     };
    //     gridConfig.onSelectionChanged = ( e ) => {
    //         $log.info( 'onSelectionChanged', e );
    //         this.setDataToGlobalVar( e );
    //         // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
    //         //     this.getStandardTextMemo(e.selectedRowsData[0]);
    //         // }
    //     };

    //     gridConfig.showBorders = true;

    //     return gridConfig;
    // }

    getAllocatedBasedOnLetterForEvaluation ( notUpdateViews?: boolean ): void {
        if ( this.chRecord.chSerials == 'T' ) {
            let self = this;
            let params = {
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.userData.businessUnit,
                "chLetter":     this.chEvaluation.chLetter
            };
            this.chEvaluationService.getAllocatedBasedOnLetterForEvaluation( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if ( data.chSerialEvaluationList ) {
                            self.serialAssignGridData = data.chSerialEvaluationList;
                        }
                    }
                    self.dataLoading = true;
                    self.updateQuantityBasedOnGrid();
                    if ( !notUpdateViews ) {
                        self.updateViews();
                    }
                    setTimeout( function () {
                        self.dataLoading = false;
                    }, 250 );
                } );
        } else {
            this.updateViews();
        }
    }

    updateQuantityBasedOnGrid (): void {
        if ( lodash.size(this.serialAssignGridData) > 0 && (this.chRecord.chSerials === 'T' || this.chRecord.chLotControlled === 'T') ) {
            if (this.serialAssignGridData.length > 0) {
                this.chEvaluation.lineQty = this.serialAssignGridData.length;
            } else {
                this.chEvaluation.lineQty = 0;
            }
            // this.updateViews();
        }
    }

    getLoginIdGridConfig (): TipGridConfig<GApprGroupsToLoginRel>  {
        let gridConfig: TipGridConfig<GApprGroupsToLoginRel> = GridComponent.getGridDefaultConfig(this.loginIdContainer);
        gridConfig.columns = this.chEvaluationService.getLoginIdGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let dataGrid = this.loginIdDataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
                this.setData( e.component.getSelectedRowsData(  )[0] );
            } else {
                this.setData( e.component.getSelectedRowsData(  )[0] );
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick getLoginIdGridConfig', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData( e.data );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData ( data: GApprGroupsToLoginRel ) {
        if ( data ) {
            this.assignToTemp = data.loginid;
        }
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo  ): boolean {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        if ( this.chRecord ) {
            switch ( eventType ) {
                case "stateChange":
                    super.cleanup();
                    if (this.domain.isChUpdating) {
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK);
                        return false;
                    }
                    $log.info( "goingtostate=", transitionInfo.goingToState );
                    // this.saveData();
                    if ( ( !transitionInfo.goingToState.includes( "app.complainthandling" ) || transitionInfo.goingToState.includes( "app.complainthandling.chlist" ) ) && this.chRecord && this.chRecord.chsn ) {
                        super.unlockCh( this.chRecord.chsn );
                    } else {
                        // this.updateMemosTextForLetter();
                    }
                    //this.domain.lockedByOther = false;
                    this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    doLogout = false;
                    break;
                case "tip:download":
                    if ( this.commentAttachSettings.viewingDoc ) {
                        this.commentAttachSettings.viewingDoc = false;
                        doLogout = true;
                    }
                    break;
                case "unloadHandler":
                    super.cleanup("unloadHandler");
                    break;
                case "tip:logout":
                    //this.validateChEvaluationData( () => {
                    super.cleanup();
                    if ( this.chRecord && this.chRecord.chsn > 0 ) {
                        this.saveData( true );
                        super.unlockCh( this.chRecord.chsn );
                        this.domain.lockedByOther = false;
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    //}, () => {
                    //} );
                    break;
            }
        }
        // if (eventType === "stateChange" && this.chRecord) {
        //     super.cleanup();
        //     $log.info("goingtostate=", super.getGoingToState());
        //     // this.saveData();
        //     if ((!super.getGoingToState().includes("app.complainthandling") || super.getGoingToState().includes("app.complainthandling.chlist")) && this.chRecord.chsn) {
        //         super.unlockCh(this.chRecord.chsn);
        //     }
        //     doLogout = false;
        // }

        return true;
    }

    /**Used when WD status is disabled and while processing from WPD to WA */
    createCHApprovalGroup ( newWhoResp: string, approvalGroup: string ): void {
        if ( !lodash.isEmpty(newWhoResp) ) {
            let params: ChProcessToNextStatusRequestDTO = {

                "chsn":                       this.chRecord.chsn,
                "chType":                     this.chTypeObject.typeCode,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup,
                "chWhoResp":                  newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,

            };
            this.chEvaluationService.processToNextChStatus( params ).subscribe( data => {
                let message = data.message;
                if ( message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    showModal("#findAssigneeModel");
                    this.chData.chRecord = data.chRecord;
                    this.chRecord = data.chRecord;
                    super.setHeaderInfo( this.chRecord);
                    this.tipSharedService.uiRouter.stateService.go( 'app.complainthandling.chapprovals', {}, { "reload": 'app.complainthandling.chapprovals' } );
                }
            } );
        }
    }

    openZoomMemoForChEvaluation (event: any,  element: TipQaUiElement ): void {
        this.zoomElement = element;
        this.zoomMemoFormComponent.loadComponent().then(zoomMemoFindFrom => {
            zoomMemoFindFrom.openZoomMemoForm(element);
        })
    }

    displayErrorMessage ( message: string ): void {
        this.warningMessage = message;
        showModal("#warningMessChDiscrep");
    }

    viewLetterList(): void {
        this.letterListGridConfig = this.getLetterListGridConfig();
        this.letterListGridData = [];
        showModal("#letterList");
        this.loadLetterList();
    }

    /* Letter List */
    getLetterListGridConfig (): TipGridConfig<ChLetterListResponseDTO> {
        let gridConfig: TipGridConfig<ChLetterListResponseDTO> = GridComponent.getGridDefaultConfig(this.letterListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.chEvaluationService.getLetterListGridColumns( this.vari[0] );
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.showBorders = true;
        return gridConfig;
    }

    loadLetterList(): void {
        let params: ChLetterListRequestDTO = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "status":       'WE'
        };
        this.chEvaluationService.getChLetterList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.letterListGridData = data.chLetterList;
            }
        });
    }

    openStandardTextFind(): void {
        this.domain.standardTextFindFormComponent.loadComponent().then(standardTextFindForm => {
            this.domain.standartTextAppliesToModule = "appliesToChEval";
            let copyToAttachmentDTO = {
                "moduleType":    this.commentAttachSettings.moduleType,
                "rStatus":       "A",
                "businessUnit":  this.commentAttachSettings.businessUnit,
                "attachmentGrp": this.commentAttachSettings.attachmentGrp
            };
            standardTextFindForm.showFindForm(false, copyToAttachmentDTO, this.domain.standartTextAppliesToModule);
        })
    }

    standardTextFindFormGridClickOK ( memo: string, attachmentGrp: number, attachmentGrpUpdated: boolean ): void {
        if ( this.chEvaluation.commentsText ) {
            this.chEvaluation.commentsText = this.chEvaluation.commentsText + "\n" + memo;
        } else {
            this.chEvaluation.commentsText = memo;
        }
        if (attachmentGrpUpdated) {
            this.commentAttachSettings.attachmentGrp = attachmentGrp;
            this.saveCommentAttachments(attachmentGrp);
        }
        this.updateCommentsText();
    }

    openDefectFindFindForm(): void {
        this.defectCodeFindFormComponent.loadComponent().then(defectCodeFindForm => {
            let findFormParams = {
                moduleType: "CH"
            };
            defectCodeFindForm.showFindForm(false, findFormParams);
        })
    }

    defectCodeFindFormGridClickOK ( selectedRows: DefectCodeFindFormEvent ) {
        if(lodash.size(selectedRows) > 0) {
            this.chEvaluation.defectCode = selectedRows[0].defectCode;
            this.dataModified();
        }
    }

    getCaDetails(): void {
        let chProductComplaint = this.getChProductComplaint(this.currentNumber);
        this.chEvaluation.casn = chProductComplaint.product.casn;
        this.originalCasn = chProductComplaint.product.casn;
        if (this.chEvaluation.casn) {
            let params: CorrectiveActionRequestDTO = {
                "casn":         this.chEvaluation.casn,
                "businessUnit": this.userData.businessUnit
            };
            this.chEvaluationService.getCorrectRecord(params, true).subscribe(data =>{
                if(data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else if (data.casn) {
                    this.chEvaluation.caStatus = data.caStatus;
                }
            });
        }
    }

    setEditorConfigForStandardDisp() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.standardDispContainer, editorConfig);
    }

    navigateToNonconformance (): void {
        if (this.chEvaluation.ncsn) {
            this.tipSharedService.uiRouter.stateService.go('app.nonconformance.ncidentification', { "ncsn": this.chEvaluation.ncsn, "stateToReturn": this.stateName });
        }
    }

    navigateToCorrectiveAction () {
        if (this.chEvaluation.casn) {
            this.tipSharedService.uiRouter.stateService.go('app.correctiveaction.caidentification', { "casn": this.chEvaluation.casn, "caReturnState": this.stateName });
        }
    }

    navigateToGridNonconformance (rowIndex: number): void {
        let dataGrid = this.serialAssignDataGrid.getGridInstance();
        let row = dataGrid.getKeyByRowIndex(rowIndex);
        if (row && row.ncsn) {
            this.tipSharedService.uiRouter.stateService.go('app.nonconformance.ncidentification', { "ncsn": row.ncsn, "stateToReturn": this.stateName });
        }
    }

    updateCaDocument(): void {
        if (this.originalCasn !== this.chEvaluation.casn) {
            if (this.originalCasn) {
                this.deleteCaDocument(this.originalCasn);
            }
            if (this.chEvaluation.casn) {
                this.insertCaDocument(this.chEvaluation.casn);
            }
        }
    }

    getCaLinkageDocumentParams(casn: number): CaLinkedDocumentUpdateRequestDTO {
        let params: CaLinkedDocumentUpdateRequestDTO = {
            'linkedDocument': {
                'casn':         casn,
                'modLinkFrom':  'CH',
                'modLinkSn':    this.chRecord.chsn,
                'modLinkNum':   this.chRecord.chnumber,
                'ismaster':     'F',
                'businessUnit': this.userData.businessUnit
            },
            'businessUnit': this.userData.businessUnit
        };
        return params;
    }

    insertCaDocument(casn: number): void {
        let params: CaLinkedDocumentUpdateRequestDTO = this.getCaLinkageDocumentParams(casn);
        this.chEvaluationService.updateSaveCaLinkedDocument(params)
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                }
            });
    }

    deleteCaDocument(casn: number): void {
        let params = this.getCaLinkageDocumentParams(casn);
        this.chEvaluationService.deleteCaLinkedDocument(params.linkedDocument)
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                }
            });
    }

    userCanEditEvaluation(): boolean {
        return this.userData.menuAccessMap.CHtsEvaluation503 && this.userData.menuAccessMap.CHtsEvaluation503.accessType == 'E';
    }

    appendStandardDispo(): void {

    }

    openPopup(popupVal) {
        if (popupVal === 83) {
            this.openPopup83(this.isStatusViewOnly, this.chRecord, (this.chTypeObject.frcCmpltEvalPop === 'T'), this.chEvaluation.chLetter);
        }
    }

    updateDmWhereUsedList(): void {
        let commentAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList, "commentsText");
        if (commentAttachment) {
			commentAttachment.settings.prevAttachGrp = commentAttachment.settings.attachmentGrp;
            commentAttachment.settings.dmWhereUsedDTOList = [];
            for (let savedLine of this.chData.chEvaluation) {
                let prevLine = this.chDataCopy.chEvaluation?.find(row => row.chEvaluationPk == savedLine.chEvaluationPk);
                if (!prevLine || savedLine.attachmentGrp != prevLine.attachmentGrp) {
                    commentAttachment.settings.dmWhereUsedDTOList.push({
                        prevAttachGrp: prevLine ? prevLine.attachmentGrp : 0,
                        attachmentGrp: savedLine.attachmentGrp ?? 0,
                        moduleType:    commentAttachment.settings.moduleType,
                        businessUnit:  commentAttachment.settings.businessUnit,
                        seqSuppNum:    savedLine.chsn?.toString(),
                        attachBarName: "Evaluation Comments"
                    });
                }
            };
            TipAttachmentBarComponent.updateDmWhereUsedList([commentAttachment]);
        }
    }
}
