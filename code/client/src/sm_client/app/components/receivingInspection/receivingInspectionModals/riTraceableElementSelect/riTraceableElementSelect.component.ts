'use strict';
import * as lodash from 'lodash';

import { Router } from '@angular/router';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ReceivingInspectionDomain } from '../../receivingInspection.domain';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { RiTracebleElementSelectService } from './riTraceableElementSelect.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RISerialNumber } from '../RISerialNumber/RISerialNumber.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ExtendedRiTransctDTO, RiTransactDTO } from 'src/sm_client/app/common/dataservice/dto/riTransactDTO.model';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';

@Component({
    selector: 'ri-traceable-element-select-modal',
    templateUrl: './riTraceableElementSelect.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipQaUiComponent,
        TipUiSortableComponent,
        TipAttachmentBarComponent,
        TipInfoDrilldownComponent,
        RISerialNumber
    ]
})
export class RiTraceableElementSelect extends ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    parentScope: any;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    riTraceableElementSelectGridContainer: string;
    riTraceableElementSelectGridGenericName: string;
    uniqueTraceableElementList: ExtendedRiTransctDTO[];
    riTraceableSelectGridData: RiTransactDTO[];
    riTraceableElementSelectGridConfig: TipGridConfig<RiTransactDTO>;
    currentSelectedTraceableElement: RiTransactDTO;
    originalTransactList: RiTransactDTO[];
    @ViewChild('riTraceableElementSelectId') riTraceableElementSelectId: ElementRef;
    riTraceableElementSelectGridHelper: GridHelper;
    lotCode: string;
    dateCode: string;
    lotQty: number;
    riSerialNumber = new LazyLoadedChildHelper<RISerialNumber>();
    @ViewChild(RISerialNumber) set riSerialNumberInit(element: RISerialNumber) {
        this.riSerialNumber.componentSetter(element);
    }
    currentScope: RiTraceableElementSelect;

    constructor(public domain: ReceivingInspectionDomain,  public riTraceableElementSelectService: RiTracebleElementSelectService,
        public receivingInspectionService: ReceivingInspectionService, public notificationService: NotificationService, public tipSharedService: TipSharedService, router: Router) {
		super('riTraceableElementSelect', receivingInspectionService, domain, notificationService, tipSharedService, false, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        this.riTraceableElementSelectGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_TRACEABLE_ELEMENT_SELECT_GRID_CONTAINER;
        this.riTraceableElementSelectGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_TRACEABLE_ELEMENT_SELECT_GRID_GENERIC_NAME;
        this.uniqueTraceableElementList = [];
        this.riTraceableSelectGridData = [];
        this.currentSelectedTraceableElement = {};
        this.currentScope = this;   
    }
    
    ngAfterViewInit(): void {
        this.riTraceableElementSelectGridHelper = new GridHelper(this.angularDataService, this.riTraceableElementSelectGridContainer, 
            this.riTraceableElementSelectGridGenericName, this.dataGrid.getGridInstance());
        this.loadTraceableElementGrid();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadTraceableElementGrid() {
        this.riTraceableElementSelectGridConfig = this.getTraceableElementGridConfig(this.vari[0]);
        this.originalTransactList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
        this.riTraceableSelectGridData = lodash.cloneDeep(this.uniqueTraceableElementList);
    }

    clickOk() {
        if (this.isSerialAssignedForAllTraceabilityRows()) {
            hideModal(this.riTraceableElementSelectId.nativeElement);
            let transactList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
            this.updateRiRecordLocally(transactList, true);
            if (this.isFromRiIdentification()) {
                this.parentScope.updateSerialList(transactList);
            }
        }
    }

    clickCancel() {
        this.domain.modifiedRiIdentRec.transactList = lodash.cloneDeep(this.originalTransactList);
        hideModal(this.riTraceableElementSelectId.nativeElement);
        if (this.isFromRiIdentification()) {
            this.parentScope.cancelSerialModal();
        }
    }

    isSerialAssignedForAllTraceabilityRows() {
        let isValid = true;
        let failedTraceableElements = this.uniqueTraceableElementList.filter(item => this.objectIsEmpty(item.serialsAdded) || item.serialsAdded.length != item.qtySn);
        if (failedTraceableElements.length > 0) {
            let warnMessage = this.getVariMessage("MORE_SERIAL_NUMBERS_ARE_REQUIRED_FOR_LOT_CODE_HEAT_CODE_DATE_CODE_RECORD");
            warnMessage = warnMessage
                .replace("%1%", failedTraceableElements[0].lotCode ? failedTraceableElements[0].lotCode : '')
                .replace("%2%", failedTraceableElements[0].heatCode ? failedTraceableElements[0].heatCode : '')
                .replace("%3%", failedTraceableElements[0].dateCode ? failedTraceableElements[0].dateCode : '')
                .replace("%4%", failedTraceableElements[0].serialsAdded ? failedTraceableElements[0].serialsAdded.length.toString() : "0")
                .replace("%5%", failedTraceableElements[0].qtySn.toString());
            this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }
        return isValid;
    }

    serialNumberModalClickOk(serials) {
        if (this.objectIsEmpty(serials)) {
            return;
        }
        let key = this.getUniqueKeyOfTraceableElement(this.currentSelectedTraceableElement);
        let matchedRecord = this.uniqueTraceableElementList.find(item => key == this.getUniqueKeyOfTraceableElement(item));
        if (matchedRecord) {
            matchedRecord.serialsAdded = serials;
        }
        this.domain.modifiedRiIdentRec.transactList = this.setQtyAndSerialsInTraceableList(key, serials);
    }

    setQtyAndSerialsInTraceableList(key, serials) {
        let transactList: any = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        let newTransactList: any = [];
        let tempKey: number = 0;
        let serialIdx: number = 0;
        transactList.forEach(traceElement => {
            if (key == this.getUniqueKeyOfTraceableElement(traceElement)) {
                let qty = traceElement.qtySn;
                for (let i = 0; i < qty; i++) {
                    let newTraceElement = lodash.cloneDeep(traceElement);
                    newTraceElement.beginningSn = serials[serialIdx].beginningSn;
                    newTraceElement.endingSn = serials[serialIdx].endingSn;
                    newTraceElement.qtySn = 1;
                    newTraceElement.tempKey = tempKey++;
                    if (i > 0) {
                        newTraceElement.riTransactPk = 0;
                        newTraceElement.riTransactSn = 0;
                    }
                    serialIdx++;
                    newTransactList.push(newTraceElement);
                }
            } else {
                traceElement.tempKey = tempKey++;
                newTransactList.push(traceElement);
            }
        });
        return newTransactList;
    }

    getTraceableElementGridConfig(lang) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riTraceableElementSelectGridContainer);
        gridConfig.columns = this.riTraceableElementSelectService.getTraceableElementSelectColumns(lang);
        gridConfig.height = 300;
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            // TODO: Fix hlog usage - $log.debug('onContentReady', e);
            e.component.selectRowsByIndexes([0]);
            this.currentSelectedTraceableElement = e.component.getSelectedRowsData()[0] ? e.component.getSelectedRowsData()[0] : {};
            this.selectionChanged(this.currentSelectedTraceableElement);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedTraceableElement = e.data;
                this.selectionChanged(e.data);
            }
        };

        gridConfig.stateStoring = this.riTraceableElementSelectGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riTraceableElementSelectGridHelper.getToolBarConfig(gridConfig.columns);
        
        return gridConfig;
    }

    selectionChanged(data) {
        if (data) {
            this.lotCode = data.lotCode;
            this.dateCode = data.dateCode;
            this.lotQty = data.qtySn;
        }
    }

    openAddOrRemoveSerialModal() {
        if (this.parentScope.name != "RIInitiation") {
            this.parentScope.findFormLoaded.riserialnumbermodal = true;
        }
        this.riSerialNumber.loadComponent().then(element => {
            element.openRISerialNumberModal();
        })
    }

    isFromRiIdentification() {
        return this.parentScope && this.parentScope.name == "receivingInspectionIdentification";
    }

    openTraceableElementSelectModal(pageScope, uniqueTraceableElementList) {
        showModal(this.riTraceableElementSelectId.nativeElement);
        this.parentScope = pageScope;
        this.uniqueTraceableElementList = uniqueTraceableElementList;
        this.loadTraceableElementGrid();

    }
}

