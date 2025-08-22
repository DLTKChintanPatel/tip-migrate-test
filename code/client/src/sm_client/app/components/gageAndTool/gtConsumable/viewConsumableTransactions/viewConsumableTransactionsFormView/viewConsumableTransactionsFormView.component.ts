// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ViewConsumableTransactionsFormViewService } from './viewConsumableTransactionsFormView.service';
import { ViewConsumableTransactionsDomain } from '../viewConsumableTransactions.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../../../../../../src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { NavigationService } from '../../../../../services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'view-consumable-transactions-form-view',
    templateUrl: './viewConsumableTransactionsFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ],
    
})
export class ViewConsumableTransactionsFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    viewConsumableTransactionsFormViewService: ViewConsumableTransactionsFormViewService;
    angularDataService: AngularDataService;
    domain: ViewConsumableTransactionsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newViewConsumableTransactionsRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("consumableHtmlEditor") consumableHtmlEditorComponent: DxHtmlEditorComponent;
    
    commentsText?: string;
    memoLoading?: boolean;
    constructor(viewConsumableTransactionsFormViewService: ViewConsumableTransactionsFormViewService, angularDataService: AngularDataService,
        viewConsumableTransactionsDomain: ViewConsumableTransactionsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("viewConsumableTransactionsFormView", angularDataService, navigationService, viewConsumableTransactionsDomain, tipSharedService);

        this.viewConsumableTransactionsFormViewService = viewConsumableTransactionsFormViewService;
        this.domain = viewConsumableTransactionsDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        this.getConsumableCommentText();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.recordChanged(this.domain.currentSelectedRecord);
            this.getConsumableCommentText();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        this.setEditorConfig();
        this.getConsumableCommentText();
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.consumableHtmlEditorComponent, editorConfig);
    }

    getConsumableCommentText() {
        this.commentsText = "";
        if (this.record) {
            let params : MemoRequestDTO = {
                moduleType:   "GT",
                rStatus:      "A",
                mtsn:         this.record.commentsMtsn,
                businessUnit: this.record.businessUnit
            };
            if(!this.isNullOrEmpty(params.mtsn)) {
                this.viewConsumableTransactionsFormViewService.getMemoText(params).subscribe(data => {
                    if (data?.message) {
                        let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.setCommentsElement(data?.memoHtml);
                    }
                });
            }
        } else {
            this.setCommentsElement("");
        }
    }
    
    setCommentsElement(memoHtml) {
        this.memoLoading = true;
        this.commentsText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
