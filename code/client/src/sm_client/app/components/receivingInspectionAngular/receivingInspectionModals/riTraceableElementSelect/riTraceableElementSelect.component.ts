// LINT_TAG 352BB105376EADB7ABD55AFAF6098DD8345892D771219B4E74F0EAD7E07FEA37
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
// import ReceivingInspectionController from '../../receivingInspection.controller';
// import GridController, { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
// import { openRISerialNumberModal } from '../RISerialNumber/RISerialNumber.controller';
// var thisScope;
// var parentScope = {};

import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ReceivingInspectionDomain } from '../../receivingInspection.domain';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { MessageDialogBoxAngularService } from '../../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { getSerialsFromFile } from "src/sm_client/app/utils/fileReadUtils";
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { RiTracebleElementSelectService } from './riTraceableElementSelect.service';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { RISerialNumber } from '../RISerialNumber/RISerialNumber.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';

@Component({
    selector: 'ri-traceable-element-select-modal',
    templateUrl: './riTraceableElementSelect.html'
})
export class RiTraceableElementSelect extends ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxAngularService;
    @Input() parentScope: any;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    riTraceableElementSelectGridContainer: string;
    riTraceableElementSelectGridGenericName: string;
    uniqueTraceableElementList: any[];
    riTraceableSelectGridData: any[];
    riTraceableElementSelectGridConfig: TipGridConfig<any>;
    currentSelectedTraceableElement: any;
    originalTransactList: any[];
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
        public receivingInspectionService: ReceivingInspectionService, public notificationService: NotificationService, public tipSharedService: TipSharedService) {
		super('riTraceableElementSelect', receivingInspectionService, domain, notificationService, tipSharedService, false);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
    }

    ngOnInit(): void {
        this.riTraceableElementSelectGridContainer = this.enums.RI_TRACEABLE_ELEMENT_SELECT_GRID_CONTAINER;
        this.riTraceableElementSelectGridGenericName = this.enums.RI_TRACEABLE_ELEMENT_SELECT_GRID_GENERIC_NAME;
        this.uniqueTraceableElementList = [];
        this.riTraceableSelectGridData = [];
        this.currentSelectedTraceableElement = {};
        this.currentScope = this;   
    }
    
    ngAfterViewInit(): void {
        this.riTraceableElementSelectGridHelper = new GridHelper(this.dataService, this.riTraceableElementSelectGridContainer, 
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
            // angular.element('#riTraceableElementSelectId').modal('hide');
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
        // angular.element('#riTraceableElementSelectId').modal('hide');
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
                .replace("%4%", failedTraceableElements[0].serialsAdded ? failedTraceableElements[0].serialsAdded.length : 0)
                .replace("%5%", failedTraceableElements[0].qtySn);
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
        let transactList = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        let newTransactList = [];
        let tempKey = 0;
        let serialIdx = 0;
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
            $log.debug('onContentReady', e);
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

        // gridConfig.stateStoring = initGridStateStoring(this, this.riTraceableElementSelectGridContainer, this.riTraceableElementSelectGridGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, this, this.riTraceableElementSelectGridContainer, this.riTraceableElementSelectGridGenericName, this.gridConfigList, this.vari[0]);
        // };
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
        // setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
        //     openRISerialNumberModal({ "parentscope": this });
        // }, 0);
        this.riSerialNumber.loadComponent().then(element => {
            element.openRISerialNumberModal({ "parentscope": this });
        })
    }

    isFromRiIdentification() {
        return this.parentScope && this.parentScope.name == "receivingInspectionIdentification";
    }
    openTraceableElementSelectModal(pageScope, uniqueTraceableElementList) {
        // angular.element('#riTraceableElementSelectId').modal('show');
        showModal(this.riTraceableElementSelectId.nativeElement);
        this.parentScope = pageScope;
        this.uniqueTraceableElementList = uniqueTraceableElementList;
        this.loadTraceableElementGrid();

    }
}


