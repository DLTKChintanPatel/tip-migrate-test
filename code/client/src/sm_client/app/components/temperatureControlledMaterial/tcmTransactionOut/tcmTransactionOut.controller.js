'use strict';
import $log from 'hlog';
import ComponentController from './../../../components/components.controller';
import GridController from './../../grid/grid.controller';
import {
    getGridInstance
} from './../../grid/grid.controller';


class TcmTransactionOutController extends ComponentController {
    constructor(tcmTransactionOutService, tcmTransactionOutDomain, $timeout, messageDialogBoxService,
        dataService, $state, $q, $scope) {

        super('tcmTransactionOut', dataService, $state, $q, $scope);
        this.domain = tcmTransactionOutDomain;
        this.scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tcmTransactionOutService = tcmTransactionOutService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', () => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.gridListContainer = this.enums.TCM_TRANSACTION_OUT_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfig();

        this.resetScreen();

    }


    //@Grid Methods
    setFocus(id) {
        $('#' + id).focus();
    }

    resetScreen() {
        this.routingListGridData = [];

        this.currentRecord = {
            transactionType: 'Inventory',
            inventoryItemNumber: '',
            inventoryStatus: '',
            locationCode: '',
            workOrder: '',
            allocationStatus: '',

        }

        this.disabled = {
            First: true,
            Prev: true,
            Next: true,
            Last: true,
            Delete: true,

        }

        this.setFocus('tcm-itemnumber')
    }

    updateFocusedRow(row) {
        if (this.visibleItems.length > 0) {
            this.currentSelectedListRecord = row;
            this.currentListRecordIndex = this.visibleItems.indexOf(row);
            let dataGrid = getGridInstance(this.gridListContainer);
            dataGrid.selectRows(row, false);
            let index = this.currentListRecordIndex;
            //Calculate Button State
            this.disabled = {
                First: index == 0,
                Prev: index == 0,
                Next: index == (this.visibleItems.length - 1),
                Last: index == (this.visibleItems.length - 1),
                Delete: false,
            }
        }
        else {
            this.disabled = {
                First: true,
                Prev: true,
                Next: true,
                Last: true,
                Delete: true,
            }
        }
    }

    getListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getGridColumns();
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 450;

        gridConfig.onRowClick = (e) => {
            self.updateFocusedRow(e.data);
        }

        //Focus row in the grid, when visiting the tab
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);

            let grid = getGridInstance(this.gridListContainer);
            let visibleItems = grid.getDataSource().items();
            self.visibleItems = visibleItems;

            if (visibleItems.length > 0) {
                if (self.currentRecordIndex == -1) {
                    self.updateFocusedRow(grid.getKeyByRowIndex(0));
                }
                else {
                    //There is already some data
                    let row = self.currentSelectedListRecord;

                    if (visibleItems.indexOf(row) == -1) {
                        //Selected row not in visible list
                        self.updateFocusedRow(grid.getKeyByRowIndex(0));
                    }
                    else {
                        //Found the selected row
                        self.updateFocusedRow(row);
                    }
                }
            }
            else {
                self.currentSelectedListRecord = {};
                self.currentRecordIndex = -1;
            }
        };
        return gridConfig;
    }

    getGridColumns() {
        let lang = this.vari[0];
        let columns = [
            {
                alignment: 'center',
                dataField: 'dmCategory',
                caption: lang.DM_CATEGORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'dmCategoryDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'revisedBy' ? 'revisedBy' : null,
                caption: lang.REVISED_BY,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'dateRevised' ? 'dateRevised' : null,
                caption: lang.DATE_REVISED,
                allowEditing: false,
                format: 'MM/dd/yyyy hh:mm',
                dataType: 'date'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }

        ];

        return columns;
    }

    prevRecord() {
        if (this.visibleItems && this.visibleItems.length > 1 && this.currentListRecordIndex > 0) {
            this.currentListRecordIndex--;
            this.updateFocusedRow(this.visibleItems[this.currentListRecordIndex])
        }
    }

    nextRecord() {
        if (this.visibleItems && this.visibleItems.length > 1 && this.currentListRecordIndex < this.visibleItems.length - 1) {
            this.currentListRecordIndex++;
            this.updateFocusedRow(this.visibleItems[this.currentListRecordIndex]);
        }
    }

    firstRecord() {
        if (this.visibleItems && this.visibleItems.length > 1) {
            this.currentListRecordIndex = 0;
            this.updateFocusedRow(this.visibleItems[this.currentListRecordIndex]);
        }
    }

    lastRecord() {
        if (this.visibleItems && this.visibleItems.length > 1) {
            this.currentListRecordIndex = this.visibleItems.length - 1;
            this.updateFocusedRow(this.visibleItems[this.currentListRecordIndex]);
        }
    }

    //@API Calls
    populateSelectorList() {

        //TODO: Requirement does not say anything how
        //to populate allocation status list
        this.allocationStatusList = [];

        //Populate Status List, default blank element
        this.inventoryStatusList = [''];
        this.submitTransactionOutItems(params)
            .then(data => {
                data.statusList.forEach(status => {
                    this.inventoryStatusList.push(element)
                });
            });
    }

    submitTransactionOutItems() {
        let params = {

        }
        this.submitTransactionOutItems(params)
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.resetScreen();
                }
            });
    }

    cancelTransactions() {
        this.resetScreen();
    }

    keydown(event, fieldName) {

    }

    openInventoryItemNumberFindForm() {

    }

    clearInventoryItemNumber() {
        this.currentRecord.inventoryItemNumber = '';
    }

    showWarnings(warningList) {
        //TODO:Show all the warnings, if everything is fine, 
        //Add to grid
    }
    reloadForInventoryItemNumber() {
        let params = {
            inventoryItemNumber : this.currentRecord.inventoryItemNumber
        }
        this.validateInventoryNumber(params)
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                else if (data.messageList.length != 0) {

                } else {
                    this.routingListGridData.push(data.item);
                    this.visibleItems.push(data.item);
                    this.updateFocusedRow(data.item);
                }
            });
    }

    inventoryStatusChanged() {

    }

    valueChanged(event, fieldName) {

        if (fieldName == 'transactionType') {

            //Warn User that they will loose their transaction list ??

            if (this.currentRecord.transactionType == 'Inventory') {
                this.currentRecord.workOrder = '';
                setFocus('tcm-itemnumber');
            }
            else {
                this.currentRecord.inventoryItemNumber = '';
                setFocus('tcm-workorder')
            }
        }
    }

    openWorkOrderFindForm() {

    }

    clearWorkOrder() {
        this.currentRecord.workOrder = '';
        //TODO: Clear the grid too
    }

    reloadForWorkOrder() {

    }

    allocationStatusChanged() {

    }
}

export default TcmTransactionOutController;
