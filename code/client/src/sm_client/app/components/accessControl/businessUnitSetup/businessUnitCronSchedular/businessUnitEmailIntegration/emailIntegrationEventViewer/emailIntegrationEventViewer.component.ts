import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import angular from "angular";
import lodash from "lodash";
import { GEmailMsgWeb } from "src/sm_client/app/common/dataservice/domain/gEmailMsgWeb.model";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { EmailMsgRequestDTO } from "src/sm_client/app/common/dataservice/dto/emailMsgRequestDTO.model";
import { ResendErroredEmailRequest } from "src/sm_client/app/common/dataservice/dto/resendErroredEmailRequest.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { LoginIdFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitEmailIntegrationDomain } from "../businessUnitEmailIntegration.domain";
import { BusinessUnitEmailIntegrationCommonController } from "../businessUnitEmailIntegrationCommon.controller";
import { EmailIntegrationEventViewerService } from "./emailIntegrationEventViewer.service";





@Component({
    selector: 'email-integration-event-viewer',
    templateUrl: './emailIntegrationEventViewer.html',
})
export class EmailIntegrationEventViewerComponent extends BusinessUnitEmailIntegrationCommonController
implements OnInit, AfterViewInit, OnDestroy {

    recordEdited: boolean;
    queryData: AgentInfoDTO;
    TEmailOptions: any;
    agentInfoListEmail: AgentInfoDTO;
    OriginalTEmailOptions: any;
    agentServerList: string[];
    eventViewerEmailRecords: GEmailMsgWeb[];
    modalMessageText: string;
    eventViewerEmailRecordGridContainer: string;
    currentSelectedMsg: GEmailMsgWebExt = {};
    eventViewerEmailRecordGenericName: string;
    screenIsViewOnly: boolean;
    eventViewerEmailRecordGridConfig: TipGridConfig<GEmailMsgWeb>;
    gridHelper: GridHelper;

    @ViewChild(GridComponent) gridComponent: GridComponent;

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
    this.loginIdFindForm.componentSetter(element);
    }

    constructor(private emailIntegrationEventViewerService: EmailIntegrationEventViewerService, 
     public domain: BusinessUnitEmailIntegrationDomain, public businessSetupDomain: BusinessUnitSetupDomain,
     tipSharedService: TipSharedService) {
        super("emailIntegrationEventViewer", domain, businessSetupDomain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
       
        this.eventViewerEmailRecords = [];
        this.agentServerList = [];
        this.agentInfoListEmail = {};
        this.TEmailOptions = {};


        this.eventViewerEmailRecordGridContainer = GRID_CONTAINERS_GENERIC_NAMES.EVENT_VIEWER_EMAIL_RECORD_GRID_CONTAINER;
        this.eventViewerEmailRecordGenericName = GRID_CONTAINERS_GENERIC_NAMES.EVENT_VIEWER_EMAIL_RECORD_GENERIC_NAME;

        if (this.businessSetupDomain.accessType != "E") {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }

        this.subscribeToEventQueueService(this.businessSetupDomain, 'RECORD_CHANGED', () => {
            this.getAgentDetailForEmail();
            this.getEmailMsg();
        });

        // this.subscribeToEventQueueService(this.businessSetupDomain,  '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
        //     if (self.recordEdited) {
        //         event.preventDefault();
        //         self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
        //         angular.element('#warningMess').modal('show');
        //     }
        // } ); to do

        this.getAgentDetailForEmail();
        this.getAgentServerList();
        this.getEmailMsg();
    }
    ngAfterViewInit(): void {

        this.gridHelper = new GridHelper(this.tipSharedService.dataService, this.eventViewerEmailRecordGridContainer,
           this.eventViewerEmailRecordGenericName, this.gridComponent.getGridInstance() );
        this.eventViewerEmailRecordGridConfig = this.getEventViewerEmailRecordGridConfig(this);

        
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    valueChanged() {
        this.recordEdited = true;
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        agentOptionsJson["TEmailOptions.Data"] = lodash.cloneDeep(this.TEmailOptions);
        let agentOptionsString = JSON.stringify(agentOptionsJson);
        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.businessSetupDomain.currentBuRecord.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };
        this.emailIntegrationEventViewerService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.recordEdited = false;
                    this.queryData = lodash.cloneDeep(data.agentInfo);
                    this.agentInfoListEmail = lodash.cloneDeep(data.agentInfo);
                    this.TEmailOptions = lodash.cloneDeep(data.agentInfo.agentOptions['TEmailOptions.Data']);
                    this.OriginalTEmailOptions = lodash.cloneDeep(data.agentInfo.agentOptions['TEmailOptions.Data']);
                }
            });
    }

    cancelSaving() {
        this.recordEdited = false;
        this.TEmailOptions = lodash.cloneDeep(this.OriginalTEmailOptions);
        this.agentInfoListEmail = lodash.cloneDeep(this.queryData);
    }

    getAgentServerList() {
        this.emailIntegrationEventViewerService.getAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.agentServerList = data.agentServers;
            } else {
                this.agentServerList = [];
            }
        });
    }

    getEmailMsg() {
        let params: EmailMsgRequestDTO = {
            "businessUnit": this.businessSetupDomain.currentBuRecord.businessUnit,
        };

        this.emailIntegrationEventViewerService.getEmailMsg(params).subscribe(data => {
            this.eventViewerEmailRecords = data.gEmailMsg;
        });
    }

    getAgentDetailForEmail() {
        let params: AgentsInfoRequestDTO = {
            "businessUnit":  this.businessSetupDomain.currentBuRecord.businessUnit,
            "agentType":     "EMAIL",
            "interfaceType": "CRONS"
        };

        this.emailIntegrationEventViewerService.getAgentDetail(params).subscribe(data => {
            if (data.agentInfoList && data.agentInfoList.length > 0) {
                this.queryData = lodash.cloneDeep(data.agentInfoList[0]);
                this.agentInfoListEmail = lodash.cloneDeep(data.agentInfoList[0]);
                this.TEmailOptions = lodash.cloneDeep(data.agentInfoList[0].agentOptions['TEmailOptions.Data']);
                this.OriginalTEmailOptions = lodash.cloneDeep(data.agentInfoList[0].agentOptions['TEmailOptions.Data']);
            } else {
                this.agentInfoListEmail = {};
                this.TEmailOptions = {};
            }
        });
    }

    getEventViewerEmailRecordGridConfig(self) {
        if (!self) {
            self = this;
        }
        let gridConfig = GridComponent.getGridDefaultConfig(this.eventViewerEmailRecordGridContainer);
        gridConfig.columns = this.emailIntegrationEventViewerService.getEventViewerEmailRecordColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedMsg = e.data;
                this.currentSelectedMsg.createdDate = dateToFrmtDateDetailed(e.data.enteredDate);
                this.currentSelectedMsg.sentMsgDate = dateToFrmtDateDetailed(e.data.sentDate);
                this.emailModalShow();
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

   

    emailModalShow() {
        this.modalMessageText = (this.currentSelectedMsg.content ? this.currentSelectedMsg.content : '');
        showModal('#emailViewerModal')
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    resendEmailMsg() {
        let params: ResendErroredEmailRequest = {
            "businessUnit": this.queryData ? this.queryData.businessUnit : this.userData.businessUnit,
            "msgId":        this.currentSelectedMsg.msgId
        };
        this.emailIntegrationEventViewerService.resendErroredEmail(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.gEmailMsg && data.gEmailMsg[0]) {
                    let gEmailMsg = data.gEmailMsg[0];
                    lodash.merge(this.currentSelectedMsg, gEmailMsg);
                }
                this.emailModalHide();
            });
    }

    emailModalHide() {
        hideModal('#emailViewerModal')
    }

    lookupAssignedTo() {
        
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    loginIdFindFormGridClickOK(rows) {
      
        this.TEmailOptions.AdminLoginId = rows[0].loginId;
        this.valueChanged();
    }


}


interface GEmailMsgWebExt extends GEmailMsgWeb {
    createdDate?: string;
    sentMsgDate?: string;
}