import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { DxHtmlEditorComponent, DxHtmlEditorModule } from "devextreme-angular";
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AttachmentRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model";
import { ServerLogRequestDTO } from "src/sm_client/app/common/dataservice/dto/serverLogRequestDTO.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { GRID_CONTAINERS_GENERIC_NAMES, LOGGING_LEVEL, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";

import { ServerLogMaintenanceService } from "./serverLogMaintenance.service";

@Component({
    selector: 'server-log-maintenance',
    templateUrl: './serverLogMaintenance.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        DxHtmlEditorModule,
        TipAttachmentBarComponent
    ],    
})

export class ServerLogMaintenance extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    serverLogMaintenanceService: ServerLogMaintenanceService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    serverLogGridContainer: string;
    serverLogGridConfig: TipGridConfig<any>;
    isReadOnly: boolean;
    prevAttachGrp: number;
    dataSource: {
        logLevel?: string;
        module?: string,
        moduleKey?: string,
        logButton?:string, 
    }[] = [];
    currentSelectedTemplate: {
        businessUnit?: string; emailTo?: string; emailCc?: string; emailFrom?: string; emailSubject?: string; emailBody?: string; 
} = {};
    logResponse: {
        logMsg?: string,
        module?: string,
        logLevel?:string, 
    } = {};
    emailAttachmentSettings: TipAttachmentSettings;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(DxHtmlEditorComponent) emailHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild('commentsAttachment') emailAttachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild('viewLogModal', { static: false }) viewLogModal: ElementRef;
    constructor(serverLogMaintenanceService: ServerLogMaintenanceService, angularDataService: AngularDataService,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("serverLogMaintenance", angularDataService, navigationService, null, tipSharedService, router);
        
        this.serverLogMaintenanceService = serverLogMaintenanceService;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.serverLogGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SERVER_LOG_MAINTENANCE_GRID_CONTAINER;
        this.validateUnAuthorizedAccess('ACfrmServerLogMaintenance326');
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit () : void {
        this.setEmailEditorConfig();
        this.prepareDataSource();
        this.loadDefaultAttachmentSettings();
        this.serverLogGridConfig = this.getGridConfig();

        this.setScreenReadOnly();
        this.initiateModal();
    }

    initiateModal() : void {
        this.makeModalsResizableAndDraggable(this.viewLogModal);
    }

    makeModalsResizableAndDraggable(modal: ElementRef) : void {
        ($(modal.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
        ($(modal.nativeElement).find('.modal-content') as any).draggable({ "handle": '.modal-header' });
        $(modal.nativeElement).on('show.bs.modal', () => {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $(modal.nativeElement).on('shown.bs.modal', () => {
            $(document).off('focusin.modal');
        });
    }

    setScreenReadOnly() : void {
        this.isReadOnly = lodash.get(this.userData, "menuAccessMap.ACfrmServerLogMaintenance326.accessType", 'N') == 'V';
    }

    prepareDataSource() : void {
        this.defaultEmailDetails();
        this.dataSource = this.serverLogMaintenanceService.getGridDataSource(this.lang());
        this.dataSource = this.dataSource.map(item => {
            item.logLevel = this.getCachedModuleLogLevelValue(item.moduleKey);
            return item;
        });
    }

    defaultEmailDetails() : void {
        this.currentSelectedTemplate = {
            "emailTo":      "",
            "emailCc":      "",
            "emailFrom":    "",
            "emailSubject": "",
            "emailBody":    ""
        };
    }

    getGridConfig() : TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.serverLogMaintenanceService.getLogGridColumns(this.lang(),this);
        gridConfig.dataSource = this.dataSource;

        gridConfig.height = 500;
        gridConfig.selection = {
            "mode": 'multiple'
        };

        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true, // Setting up update ability for future updates when log level can be changed
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);

            if (e.dataField == "logLevel") {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.setValue(args.value);
                    this.setCachedModuleLogLevelValue(e.row.data.moduleKey, args.value);
                };
            }
        };

        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);

            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' ) {
                if (e.column && (!e.column.type || e.column.type != "selection")) {
                    let dataGrid = this.dataGrid.getGridInstance();
                    if (dataGrid) {
                        dataGrid.selectRows([e.data],false);
                    }
                }
            }
        };
        return gridConfig;
    }

    getCachedModuleLogLevelValue(module : string) {
        let dataKey = 'logLevel_' + module + '_' + this.userData.loginId;
        if (localStorage.getItem(dataKey) === null) {
            localStorage[dataKey] = JSON.stringify(LOGGING_LEVEL.ERROR);
        }

        return JSON.parse(localStorage[dataKey]);
    }

    setCachedModuleLogLevelValue(module: string, value) : void {
        let dataKey = 'logLevel_' + module + '_' + this.userData.loginId;
        localStorage[dataKey] = JSON.stringify(value);
    }

    refreshLogs() : void {
        this.getServerLogs(this.logResponse.module, this.logResponse.logLevel);
    }

    getServerLogs(moduleName, logLevel) : void {
        // TODO: Fix hlog usage - $log.info('getServerLogs ');
        let params : ServerLogRequestDTO = {
            "module":   moduleName,
            "logLevel": logLevel,
        };
        this.serverLogMaintenanceService.getServerLogs(params).subscribe((data)=>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.logResponse = {
                    "logMsg":   data.logMsg,
                    "module":   moduleName,
                    "logLevel": logLevel
                };
                ($(this.viewLogModal.nativeElement) as any).modal('show');
            }
        });
    }

    viewLogModalHide() : void {
        ($(this.viewLogModal.nativeElement) as any).modal('hide');
    }

    isModuleSelected() : boolean {
        let dataGrid = null;
        if (this.dataGrid) {
            dataGrid = this.dataGrid.getGridInstance();
        }
        return dataGrid && dataGrid.getSelectedRowsData().length > 0;
    }

    openEmailSendingModal() : void {
        this.defaultEmailDetails();
        let dataGrid = this.dataGrid.getGridInstance();
        // TODO: Fix hlog usage - $log.info('getServerLogs ', dataGrid);

        let selectedRows = dataGrid.getSelectedRowsData();
        let moduleLogLevelList = selectedRows.map(item => {
            return {
                "module":   item.moduleKey,
                "logLevel": item.logLevel
            };
        });

        this.currentSelectedTemplate.emailSubject = this.buildEmailSubject(moduleLogLevelList);

        let params :ServerLogRequestDTO = {
            "moduleLogLevelList": moduleLogLevelList,
            "businessUnit":       this.userData.businessUnit
        };

        this.serverLogMaintenanceService.getServerLogsForEmail(params).subscribe((response)=>{
            let data : any = response;
            if (data.message == "NO_LOGS_FOUND_FOR_VARIED_REASONS" && data.failedModuleList.length > 0) {
                let warnMessage = this.getVariMessage(data.message) + "\n"
                    + this.getVariMessage("LIST_OF_MODULES_WITH_NO_LOGS").replace("%1%", data.failedModuleList.join(", "));

                this.messageDialogBoxService.show(warnMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                    if (moduleLogLevelList.length > data.failedModuleList.length) {
                        this.prepareDataAndShowEmailSendingModal(data);
                    }
                });
            } else if (data.message && !(data.messageType == "INFO" && data.message.includes("Success"))) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.prepareDataAndShowEmailSendingModal(data);
            }
        });
    }

    prepareDataAndShowEmailSendingModal(data) : void {
        this.emailAttachmentSettings = {
            ...this.emailAttachmentSettings,
            attachmentGrp: data.attachmentGrp,
            businessUnit: data.businessUnit,
        };
        this.prevAttachGrp = data.attachmentGrp;

        showModal('#emailSendingModal');
    }

    buildEmailSubject(moduleLogLevelList): string {
        let moduleList = moduleLogLevelList.map(item => item.module);
        let modules = moduleList.join(", ");
        return this.getVariMessage("TIPQA_SERVER_LOGS_OF_MODULES").replace("%1%", modules);
    }

    setEmailEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.width = '100%';

        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.emailHtmlEditorComponent, editorConfig);
    }

    loadDefaultAttachmentSettings() : void {
        this.emailAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "AC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
    }

    cancelEmailSending(skipAttachmentCancel?: boolean) : void {
        if (skipAttachmentCancel) {
            this.callCloseEmailSendingModal();
            return;
        }

        TipAttachmentBarComponent.cancelAttachmentBars([ this.emailAttachmentBarComponent ]).then(() => {
            this.callCloseEmailSendingModal();
        });
    }

    callCloseEmailSendingModal() : void {
        this.closeEmailSendingModal();
        this.loadDefaultAttachmentSettings();
    }

    closeEmailSendingModal(): void {
        hideModal('#emailSendingModal');
        if (this.emailAttachmentSettings.attachmentGrp > 0 ) {
            let attachmentInfoParams : AttachmentRequestDTO = {
                "moduleType":    "AC",
                "businessUnit":  this.emailAttachmentSettings.businessUnit,
                "attachmentGrp": this.emailAttachmentSettings.attachmentGrp
            };
            this.serverLogMaintenanceService.deleteServerLogEmailAttachments(attachmentInfoParams, true);
        }
    }

    sendEmail() : void {
        TipAttachmentBarComponent.saveAttachmentBars([ this.emailAttachmentBarComponent ]).then(() => {
            this.currentSelectedTemplate.businessUnit = this.userData.businessUnit;
            let attachmentInfoParams = {
                "moduleType":    "AC",
                "businessUnit":  this.emailAttachmentSettings.businessUnit,
                "attachmentGrp": this.emailAttachmentSettings.attachmentGrp
            };

            let params = {
                "emailInfo":      this.currentSelectedTemplate,
                "attachmentInfo": attachmentInfoParams
            };
            this.serverLogMaintenanceService.sendServerLogEmail(params).subscribe(data => {
                if (data.message != "Success") {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDmWhereUsedList();
                }

                this.cancelEmailSending(true);
            });
        });
    }

    keydownFromModal(event) : void {
        if (event.keyCode == 27) {
            this.cancelEmailSending();
        }
    }

    saveAttachment(attachmentGrp: number): void  {
        this.emailAttachmentSettings = {
            ...this.emailAttachmentSettings,
            attachmentGrp,
        };
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.emailAttachmentBarComponent.settings();
        this.emailAttachmentSettings = {
            ...currentSettings,
            prevAttachGrp: this.prevAttachGrp,
            attachmentGrp: this.emailAttachmentSettings.attachmentGrp
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.emailAttachmentSettings],
            this.emailAttachmentBarComponent.attachmentService,
            this.emailAttachmentBarComponent.lang()
        );
    }

    dmDocumentFindClickCancel(): void {
        // Dummy function to prevent console error when cancelling DM Document modal from attachment bar
    }
}// Missing CommonModule export
