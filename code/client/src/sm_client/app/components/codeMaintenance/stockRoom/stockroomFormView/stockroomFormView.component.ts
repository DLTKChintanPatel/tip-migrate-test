import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StockroomFormViewService } from './stockroomFormView.service';
import { StockroomDomain } from '../stockroom.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { GtStockRoomResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomResponseDTO.model';
import { GtStockRoomRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { Router } from '@angular/router';
@Component({
    selector: 'stockroom-form-view',
    templateUrl: './stockroomFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        FormsModule,
        CommonModule,
        CapitalizeDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class StockroomFormView extends BaseComponentController implements OnInit, OnDestroy {
    newStockroomRecord: any;

    recordSignal = signal<GtStockRoomResponseDTO>({});
    readOnlySignal = signal<boolean>(false);

    codeMaintenanceFormViewComponent = viewChild(GenericCodeMaintenanceFormViewComponent);

    get record() {
        return this.recordSignal();
    }
    set record(value: GtStockRoomResponseDTO) {
        this.recordSignal.set(value);
    }

    get readOnly() {
        return this.readOnlySignal();
    }
    set readOnly(value: boolean) {
        this.readOnlySignal.set(value);
    }

    constructor(readonly stockroomFormViewService: StockroomFormViewService, readonly angularDataService: AngularDataService,
        readonly domain: StockroomDomain, readonly messageDialogBoxService: MessageDialogBoxService,
        readonly navigationService: NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("stockroomFormView", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        const record = this.recordSignal();
        if(record.stockRoom && record.stockRoom != ""){
            return true;
        }
        return false;
    }

    getDate(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    saveData() {
        if (this.validationCheck()) {
            const record = this.recordSignal();
            let params : GtStockRoomRequestDTO = {
                isNew: this.domain.newRecord,
                businessUnit:   this.userData.businessUnit,
                stockRoom:      record.stockRoom,
                stockRoomDesc:  record.stockRoomDesc,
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
                        const formViewComp = this.codeMaintenanceFormViewComponent();
                        if (formViewComp) {
                            formViewComp.updateRecordInGrid(data, this.filterBy.bind(this));
                            formViewComp.changeRecordTo(data);
                        }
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

    onRecordPropertyChange(property: string, value: any): void {
        this.recordSignal.update(r => {
            r[property] = value;
            return r;
        });
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.valueChanged();
        }
    }

    recordChanged(record: any) {
        this.recordSignal.set(record);
        this.readOnlySignal.set(this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()));
    }
}
