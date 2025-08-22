// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiMaintainLocByInspectionFormViewService } from './riMaintainLocByInspectionFormView.service';
import { RiMaintainLocByInspectionDomain } from '../riMaintainLocByInspection.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import {LocationFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import {WarehouseFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component";
import {RiRecordLocationUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/riRecordLocationUpdateRequestDTO.model";
import { NavigationService } from '../../../../../services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'ri-maintain-loc-by-inspection-form-view',
    templateUrl: './riMaintainLocByInspectionFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class RiMaintainLocByInspectionFormView extends BaseComponentController implements OnInit, OnDestroy {
    riMaintainLocByInspectionFormViewService: RiMaintainLocByInspectionFormViewService;
    angularDataService: AngularDataService;
    domain: RiMaintainLocByInspectionDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newRiMaintainLocByInspectionRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    locationMRUValues: string[];
    warehouseMRUValues: string[];

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(WarehouseFindFormComponent) warehouseFindFormComponent: WarehouseFindFormComponent;

    constructor(riMaintainLocByInspectionFormViewService: RiMaintainLocByInspectionFormViewService, angularDataService: AngularDataService,
        riMaintainLocByInspectionDomain: RiMaintainLocByInspectionDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("riMaintainLocByInspectionFormView", angularDataService, navigationService, riMaintainLocByInspectionDomain, tipSharedService);

        this.riMaintainLocByInspectionFormViewService = riMaintainLocByInspectionFormViewService;
        this.domain = riMaintainLocByInspectionDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.locationMRUValues = this.angularDataService.getMRUList('locationMRU');
        this.warehouseMRUValues = this.angularDataService.getMRUList('warehouseMRU');
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    saveData() {
        this.updateMRUs();
        let params : RiRecordLocationUpdateRequestDTO = {
            "risn":         this.domain.currentSelectedRecord.risn,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "location":     this.record.location,
            "warehouse":    this.record.warehouse
        };
        this.riMaintainLocByInspectionFormViewService.updateRiRecordLocation( params )
            .subscribe( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    let riMaintainLocByInsp = data.riMaintainLocByInsp;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(riMaintainLocByInsp, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(riMaintainLocByInsp);
                    this.domain.clearFlags();
                }
            } );
    }

    updateMRUs () {
        if (this.domain.queryData.location) {
            this.angularDataService.addMRUEntry('locationMRU', this.domain.queryData.location);
        }
        if (this.domain.queryData.warehouse) {
            this.angularDataService.addMRUEntry('warehouseMRU', this.domain.queryData.warehouse);
        }
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.risn == record.risn;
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
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || this.record.businessUnit != this.userData.businessUnit;
    }

    openLocationFindForm() {
        let findFormParams = {
            moduleType: "RI"
        }
        this.locationFindFormComponent.showFindForm(findFormParams);
    }

    openWarehouseFindForm() {
        this.warehouseFindFormComponent.showFindForm();
    }

    locationFindFormGridClickOK(rowData) {
        this.record.location = rowData[0].locateCode;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    wareHouseFindFormGridClickOK(rowData) {
        this.record.warehouse = rowData[0].warehouse;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }
}
