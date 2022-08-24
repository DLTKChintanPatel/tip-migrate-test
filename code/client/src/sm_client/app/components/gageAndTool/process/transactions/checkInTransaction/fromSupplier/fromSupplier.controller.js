// LINT_TAG A120D50BB4D32C6BF5499E988EB9BCA3352EF48DF636C4661A63C563811169D5
// LINT_TAG AE38FFAB1E44D682CB693289E99315C09130B80A4219D52300A738A5794BEF91
'use strict';
import moment from 'moment';
import CheckInTransactionController from '../checkInTransaction.controller';
import TreeListController from "../../../../../treeList/treeList.controller";
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
import { openStockRoomLocFindForm } from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
class FromSupplierController extends CheckInTransactionController {
    constructor(gtInFromSupplierService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, checkInTransactionService, messageDialogBoxService) {
        super("FromSupplier", checkInTransactionService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.fromState = $stateParams.fromState;
        this.gtInFromSupplierService = gtInFromSupplierService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain.treeListContainer = this.enums.GT_IN_FROM_SUPPLIER_TREE_LIST_CONTAINER;
        this.domain.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.visited = {};
        this.domain.statusList = [ 'OS' ];
        this.domain.header = {
            ...this.domain.currentUserData
        };
        this.domain.requestingEmployee = { ...this.domain.currentUserData };
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "FromSupplier";
        $scope.$on('CLEAR_IN_FROM_SUPPLIER_ITEM_SPECIFIC_DATA', ()=> {
            this.currentSelectedRecord = {};
        });
        this.loadTreeList();
    }

    loadTreeList() {
        this.convertStringToDateForListData([ "shipperDate", "lastCalDate", "dueDate", "outDate", "supplierAuthDate", "calDueDate", "inDateCompleted" ]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.gtInFromSupplierService.getTreeListColumns(this.vari[0]));
    }

    saveChanges() {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        let gridRow = treeList.getNodeByKey(this.currentSelectedKey).data;
        gridRow.certificateNum = this.currentSelectedRecord.certificateNum;
        gridRow.calibrationCost = this.currentSelectedRecord.calibrationCost;
        gridRow.supplierAuthDoc = this.currentSelectedRecord.supplierAuthDoc;
        gridRow.supplierAuthDate = this.currentSelectedRecord.supplierAuthDate;
        gridRow.contractAuthDoc = this.currentSelectedRecord.supplierAuthDoc;
        gridRow.contractAuthDate = this.currentSelectedRecord.supplierAuthDate;
        gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        gridRow.inDateCompleted = this.currentSelectedRecord.inDateCompleted;
        gridRow.location = this.currentSelectedRecord.location;
        gridRow.maintenanceDetailsUpdated = true;
        if (this.currentSelectedRecord && this.currentSelectedRecord.frequencyType != 'Uses' && this.currentSelectedRecord.frequency) {
            if (this.domain.gtSetup.calculateToolUsage && this.domain.gtSetup.calDueConfig == 'D') {
                if (this.currentSelectedRecord.inDateCompleted) {
                    gridRow.calDueDate = moment(this.currentSelectedRecord.inDateCompleted).add(this.currentSelectedRecord.frequency, this.currentSelectedRecord.frequencyType).toDate();
                }
            } else if (this.domain.gtSetup.calDueConfig && this.domain.gtSetup.calDueConfig == 'T') {
                this.dataService.getCurrentDBTime().then(result => {
                    if (result.data.message) {
                        this.messageDialogBoxService.show(result.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let currentDate = new Date(result.data.currentDate);
                        gridRow.calDueDate = moment(currentDate).add(this.currentSelectedRecord.frequency, this.currentSelectedRecord.frequencyType).toDate();
                        this.currentSelectedRecord.calDueDate = gridRow.calDueDate;
                    }
                });
            } else if (this.domain.gtSetup.calDueConfig && this.domain.gtSetup.calDueConfig == 'C') {
                if (this.currentSelectedRecord.calDueDate) {
                    gridRow.calDueDate = moment(this.currentSelectedRecord.calDueDate).add(this.currentSelectedRecord.frequency, this.currentSelectedRecord.frequencyType).toDate();
                }
            }
        }
        super.cancelChanges();
    }

    openStockRoomLocFindForm() {
        this.showModal('stockRoomFamilyQuery');
        openStockRoomLocFindForm(this);
    }

    stockRoomLocFindFormGridClickOK(data) {
        this.currentSelectedRecord.location = data[0].location;
        this.valueChanged();
        this.hideModal('stockRoomFamilyQuery');
    }
}

export default FromSupplierController;
