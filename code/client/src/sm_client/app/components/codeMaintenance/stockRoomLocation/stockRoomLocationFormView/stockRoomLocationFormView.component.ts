import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StockRoomLocationFormViewService } from './stockRoomLocationFormView.service';
import { StockRoomLocationDomain } from '../stockRoomLocation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { GtTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model';
import { GtStockRoomRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomRequestDTO.model';
import { GtStockRoomResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomResponseDTO.model';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ToLowerCaseDirective } from 'src/sm_client/app/common/tipAttributeDirectives/toLowerCase/toLowerCase.directive';

@Component({
    selector: 'stock-room-location-form-view',
    templateUrl: './stockRoomLocationFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    LoginIdFindFormModule,
    FormsModule,
    CommonModule,
    LoginIdFindFormComponent,
    CapitalizeDirective,
    ToLowerCaseDirective
  ]
})
export class StockRoomLocationFormView extends BaseComponentController implements OnInit, OnDestroy {
    stockRoomLocationFormViewService: StockRoomLocationFormViewService;
    angularDataService: AngularDataService;
    domain: StockRoomLocationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newStockRoomLocationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindForm : LoginIdFindFormComponent;

    stockRoomObj: GtStockRoomResponseDTO;
    toolTypeObj: GtType;
    gtStockRoomList?: any;
    toolTypeList?: any;

    openedFindForm?: string;
    constructor(stockRoomLocationFormViewService: StockRoomLocationFormViewService, angularDataService: AngularDataService,
        stockRoomLocationDomain: StockRoomLocationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("stockRoomLocationFormView", angularDataService, navigationService, stockRoomLocationDomain, tipSharedService, router);

        this.stockRoomLocationFormViewService = stockRoomLocationFormViewService;
        this.domain = stockRoomLocationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        this.activate();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => { 
            this.stockRoomModified();
            this.toolTypeModified();
        });
        
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => { 
            this.stockRoomModified();
            this.toolTypeModified();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() : void {
        this.gtStockRoomList = [];
        this.toolTypeList = [];
        this.stockRoomModified();
        this.toolTypeModified();
        this.getStockRoomList();
        this.getGtTypeList();
    }

    getStockRoomList() {
        let request : GtStockRoomRequestDTO = {
            businessUnit: this.userData.businessUnit
        };
        return this.stockRoomLocationFormViewService.listStockRoom(request)
            .subscribe(data => {
                if (data?.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gtStockRoomList = data?.gtStockRoomList;
                    this.gtStockRoomList.sort((a, b) => (a.stockRoom > b.stockRoom) ? 1 : -1);
                    this.stockRoomModified();
                }
            });
    }

    getGtTypeList() {
        let request : GtTypeRequestDTO = {
            businessUnit: this.userData.businessUnit
        };
        return this.stockRoomLocationFormViewService.getGTTypeList(request)
            .subscribe(data => {
                if (data?.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.toolTypeList = data?.gtTypeList;
                    this.toolTypeList.sort((a, b) => (a.gtype > b.gtype) ? 1 : -1);
                    this.toolTypeModified();
                }
            });
    }

    stockRoomModified() : void {
        this.stockRoomObj = this.gtStockRoomList.find(t => t.stockRoom == this.record.stockRoom);
        if(!this.stockRoomObj) {
            this.stockRoomObj = {};
            this.stockRoomObj.stockRoomDesc = "";
        }
    }

    toolTypeModified() : void {
        this.toolTypeObj = this.toolTypeList.find(t => t.gtype == this.record.gtype);
        if(!this.toolTypeObj) {
            this.toolTypeObj = {};
            this.toolTypeObj.gtypeDesc = '';
        }
    }

    getDate(date: Date) : string | null {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    openLoginIdFindForm(from: string) : void {
        switch(from) {
            case 'primary':
                this.openedFindForm = from;
                break;
            case 'secondary':
                this.openedFindForm = from;
                break;
            case 'alternate':
                this.openedFindForm = from;
                break;
            default:
                // TODO: Fix hlog usage - $log.info('openLoginIdFindForm invalid input from: ' + from);
                break;
        }
        this.loginIdFindForm.showFindForm();
    }

    loginIdFindFormClickOk(data) : void {
        switch(this.openedFindForm) {
            case 'primary':
                this.record.primaryGtLocationContact = data[0].loginId;
                break;
            case 'secondary':
                this.record.secondaryGtLocationContact = data[0].loginId;
                break;
            case 'alternate':
                this.record.alternateGtLocationContact = data[0].loginId;
                break;
        }
        this.codeMaintenanceFormViewComponent.recordIsEdited();
    }

    validationCheck() {
        if (isNullOrEmpty(this.record.location)) {
            this.messageDialogBoxService.show(this.getVariMessage('ENTER_STOCK_ROOM_LOCATION'), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (isNullOrEmpty(this.record.stockRoom)) {
            this.messageDialogBoxService.show(this.getVariMessage('ENTER_STOCK_ROOM'), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (isNullOrEmpty(this.record.gtype)) {
            this.messageDialogBoxService.show(this.getVariMessage('ENTER_TOOL_TYPE'), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    saveData() {
        if (this.validationCheck()) {
            let params : GtLocationRequestDTO = {
                isNew:                      this.domain.isNewRecord(),
                location:                   this.record.location,
                gtLocationPk:               this.record.gtLocationPk || 0,
                locationDesc:               this.record.locationDesc,
                stockRoom:                  this.record.stockRoom,
                gtype:                      this.record.gtype,
                rstatus:                     "A",
                businessUnit:               this.userData.businessUnit,
                primaryGtLocationContact:   this.record.primaryGtLocationContact ? this.record.primaryGtLocationContact : undefined,
                secondaryGtLocationContact: this.record.secondaryGtLocationContact ? this.record.secondaryGtLocationContact : undefined,
                alternateGtLocationContact: this.record.alternateGtLocationContact ? this.record.alternateGtLocationContact : undefined,
            };
    
            this.stockRoomLocationFormViewService.saveUpdateStockRoomLocation( params )
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'saveUpdateStockRoomLocation: ', data );
                    if ( data?.message ) {
                        this.warningMessage = this.vari[0][data.message] || data.message;
                        this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STOCK_ROOM_LOCATION);
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(data, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(data);
                        this.domain.clearFlags();
                    }
            });
        }
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return record.gtLocationPk == item.gtLocationPk;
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
