'use strict';
import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';
import {CharManagementService} from './charManagement.service';
import {CharManagementDomain} from './charManagement.domain';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PoNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ProcessFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';

import { CharManagementCommonController } from './charManagementCommon.controller';
import * as Tesseract from 'tesseract.js'
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';

@Component({
	selector: 'char-management',
    templateUrl: './charManagement.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CustomerFindFormComponent,
        ManufacturerFindFormComponent,
        OperationFindFormComponent,
        PartNumberFindFormComponent,
        PoNumberFindFormComponent,
        ProcessFindFormComponent,
        SupplierFindFormComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent
    ]
})
export class CharManagement extends CharManagementCommonController implements OnInit, OnDestroy{

    charManagementService: CharManagementService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CharManagementDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    fromModule: string;
    usedIp: boolean = false;
   
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.domain.operationFindForm.componentSetter(element);
    }

    @ViewChild(ProcessFindFormComponent) set processFindFormInit(element: ProcessFindFormComponent) {
        this.domain.processFindForm.componentSetter(element);
    }
        
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.domain.customerFindForm.componentSetter(element);
    }

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.domain.partNumberFindForm.componentSetter(element);
    }

    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.domain.poNumberFindForm.componentSetter(element);
    }

    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.domain.supplierFindForm.componentSetter(element);
    }
        
    @ViewChild(ManufacturerFindFormComponent) set manufacturerFindFormInit(element: ManufacturerFindFormComponent) {
        this.domain.manufacturerFindForm.componentSetter(element);
    }

    constructor(charManagementService: CharManagementService,
        charManagementDomain: CharManagementDomain, tipSharedService: TipSharedService, router: Router) {
        super("charManagement", charManagementService, tipSharedService.navigationService, charManagementDomain, tipSharedService, router);

        this.domain = charManagementDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.charManagementService = charManagementService;
        this.vari = this.angularDataService.returnLanguage();
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain,'CREATE_RECORD', () => {
            this.create();
        });
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.loadCounter = 0;
        this.activate();

        if (!this.domain.tesseractWorker) {
            this.createTesseractWorker();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CHAR_MANAGEMENT);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateRecord(false);
    }

    activate() {
        super.activate();
    }

    getIpAndCreateTesseractWorker()  {
        if (!this.usedIp) {
            this.getServerIpAddress().then(data => {
                this.usedIp = true;
                if (data) {
                    this.createTesseractWorker(data);
                }
            });
        } else {
            this.messageDialogBoxService.show("Language loading failed for tesseract. Characteristic Management Scanning will not work properly.", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    createTesseractWorker(data?: any) {
        let url = data;
        if (isNullOrEmptyString(url)) {
            this.getIpAndCreateTesseractWorker();
            return;
        }

        Tesseract.createWorker({
            "workerPath": './scripts/worker.min.js',
            "corePath":   './scripts/tesseract-core.wasm.js',
            "gzip":       false,
            "logger":     m => console.log(m)
        }).then(worker => {
            this.domain.tesseractWorker = worker;
            (async () => {
                this.showLoadPanel();
                try {
                    const langRes = await fetch("./scripts/gdt_model_17.traineddata");
                    const langData = new Uint8Array(await langRes.arrayBuffer());
                    await this.domain.tesseractWorker.FS("writeFile", ["gdt_model_17.traineddata", langData]);
                    await this.domain.tesseractWorker.load();
                    // await this.domain.tesseractWorker.loadLanguage('gdt_model_17');
                    await this.domain.tesseractWorker.initialize('gdt_model_17');
                }  catch (err) {
                    this.getIpAndCreateTesseractWorker();
                }
                this.hideLoadPanel();
            })();
        });
    }
}
