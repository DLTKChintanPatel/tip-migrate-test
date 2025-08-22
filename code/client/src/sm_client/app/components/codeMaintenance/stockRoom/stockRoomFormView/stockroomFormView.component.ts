// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StockroomFormViewService } from './stockroomFormView.service';
import { StockroomDomain } from '../stockroom.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { GtStockRoomResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomResponseDTO.model';
import { GtStockRoomRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'stockroom-form-view',
    templateUrl: './stockroomFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class StockroomFormView extends BaseComponentController implements OnInit, OnDestroy {
    stockroomFormViewService: StockroomFormViewService;
    angularDataService: AngularDataService;
    domain: StockroomDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newStockroomRecord: any;
    record: GtStockRoomResponseDTO;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(stockroomFormViewService: StockroomFormViewService, angularDataService: AngularDataService,
        stockroomDomain: StockroomDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("stockroomFormView", angularDataService, navigationService, stockroomDomain, tipSharedService);

        this.stockroomFormViewService = stockroomFormViewService;
        this.domain = stockroomDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if(this.record.stockRoom && this.record.stockRoom != ""){
            return true;
        }
        return false;
    }

    getDate(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    saveData() {
        if (this.validationCheck()) {
            let params : GtStockRoomRequestDTO = {
                isNew: this.domain.newRecord,
                businessUnit:   this.userData.businessUnit,
                stockRoom:      this.record.stockRoom,
                stockRoomDesc:  this.record.stockRoomDesc,
                rstatus:         "A",
                empNumScanOnly: "F"
            };
            this.stockroomFormViewService.saveUpdateStockRoom( params )
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'saveUpdateStockRoom: ', data );
                    if ( data?.message ) {
                        //DUPLICATE_RECORD_IN_OTHER_BU
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STOCK_ROOM);
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(data, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(data);
                        this.domain.clearFlags();
                    }
                } );
        }
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record: GtStockRoomResponseDTO, item: GtStockRoomResponseDTO) {
        return record.stockRoom == item.stockRoom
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
