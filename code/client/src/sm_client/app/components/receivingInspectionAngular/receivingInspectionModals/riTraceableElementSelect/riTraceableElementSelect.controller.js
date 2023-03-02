// LINT_TAG 352BB105376EADB7ABD55AFAF6098DD8345892D771219B4E74F0EAD7E07FEA37
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController, { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { openRISerialNumberModal } from '../RISerialNumber/RISerialNumber.controller';
var thisScope;
var parentScope = {};

class RiTraceableElementSelectController extends ReceivingInspectionController {
    constructor(riTraceableElementSelectService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("riTraceableElementSelect", riTraceableElementSelectService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        thisScope = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.riTraceableElementSelectService = riTraceableElementSelectService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.riTraceableElementSelectGridContainer = this.enums.RI_TRACEABLE_ELEMENT_SELECT_GRID_CONTAINER;
        this.riTraceableElementSelectGridGenericName = this.enums.RI_TRACEABLE_ELEMENT_SELECT_GRID_GENERIC_NAME;
        this.uniqueTraceableElementList = [];
        this.riTraceableSelectGridData = [];
        this.currentSelectedTraceableElement = {};
        this.loadTraceableElementGrid();
    }

    loadTraceableElementGrid() {
        this.riTraceableElementSelectGridConfig = this.getTraceableElementGridConfig(this.vari[0]);
        this.originalTransactList = angular.copy(this.domain.modifiedRiIdentRec.transactList);
        this.riTraceableSelectGridData = angular.copy(this.uniqueTraceableElementList);
    }

    clickOk() {
        if (this.isSerialAssignedForAllTraceabilityRows()) {
            angular.element('#riTraceableElementSelectId').modal('hide');
            let transactList = angular.copy(this.domain.modifiedRiIdentRec.transactList);
            this.updateRiRecordLocally(transactList, true);
            if (this.isFromRiIdentification()) {
                parentScope.updateSerialList(transactList);
            }
        }
    }

    clickCancel() {
        this.domain.modifiedRiIdentRec.transactList = angular.copy(this.originalTransactList);
        angular.element('#riTraceableElementSelectId').modal('hide');
        if (this.isFromRiIdentification()) {
            parentScope.cancelSerialModal();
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
                    let newTraceElement = angular.copy(traceElement);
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
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.riTraceableElementSelectService.getTraceableElementSelectColumns(lang);
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            $log.debug('onContentReady', e);
            e.component.selectRowsByIndexes(0);
            this.currentSelectedTraceableElement = e.component.getSelectedRowsData()[0] ? e.component.getSelectedRowsData()[0] : {};
            this.selectionChanged(this.currentSelectedTraceableElement);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedTraceableElement = e.data;
                this.selectionChanged(e.data);
            }
        };

        gridConfig.stateStoring = initGridStateStoring(this, this.riTraceableElementSelectGridContainer, this.riTraceableElementSelectGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.riTraceableElementSelectGridContainer, this.riTraceableElementSelectGridGenericName, this.gridConfigList, this.vari[0]);
        };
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
        if (parentScope.name != "RIInitiation") {
            parentScope.findFormLoaded.riserialnumbermodal = true;
        }
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openRISerialNumberModal({ "parentscope": this });
        }, 0);
    }

    isFromRiIdentification() {
        return parentScope && parentScope.name == "receivingInspectionIdentification";
    }
}

export function openTraceableElementSelectModal(pageScope, uniqueTraceableElementList) {
    angular.element('#riTraceableElementSelectId').modal('show');
    parentScope = pageScope;
    thisScope.uniqueTraceableElementList = uniqueTraceableElementList;
    thisScope.loadTraceableElementGrid();
}

export default RiTraceableElementSelectController;
