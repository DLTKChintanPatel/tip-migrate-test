// LINT_TAG C3B32B0FBA972D448C65808B589D6CC5B15B81B54958B41E241A59887E830240
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class RepairOrderFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'repairOrderFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.repairOrderListGridContainer = 'repairOrderListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#repairOrderQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#repairOrderQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#repairOrderQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#repairOrderQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.repairOrderListGridConfig = this.getRepairOrderListGridConfig();
        this.repairOrderListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findRepairOrder() {
        angular.element('#repairOrderListTab').trigger('click');
        if (this.findForm.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.findForm.partNumber);
        }
        if (this.findForm.customerNumber) {
            this.dataService.addMRUEntry('customerNumberMRU', this.findForm.customerNumber);
        }

        this.repairOrderListGridData = [];
        let params = {
            "repairNumber":         this.findForm.repairNumber,
            "partNumber":           this.findForm.partNumber,
            "partRevision":         this.findForm.partRevision,
            "serialNumber":         this.findForm.serialNumber,
            "problemDescription":   this.findForm.problemDescription,
            "customerNumber":       this.findForm.customerNumber,
            "serviceRequestNumber": this.findForm.serviceRequestNumber,
            "requestType":          this.findForm.requestType,
            "dateCreated":          this.dateToFrmtDate(this.findForm.dateCreated),
            "dateClosed":           this.dateToFrmtDate(this.findForm.dateClosed),
            "resolveByDate":        this.dateToFrmtDate(this.findForm.resolveByDate),
            "promiseDate":          this.dateToFrmtDate(this.findForm.promiseDate),
            "unitOfMeasure":        this.findForm.unitOfMeasure,
            "quantity":             this.findForm.quantity,
            "qtyReceived":          this.findForm.qtyReceived,
            "qtyShipped":           this.findForm.qtyShipped,
            "qtyInWip":             this.findForm.qtyInWip,
            "businessUnit":         this.userData.businessUnit
        };
        console.log(this.findForm);

        this.dataService.findRepairOrderList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.repairOrderListGridData = data.data.repairOrderList;
            }
        });
    }

    getRepairOrderListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getRepairOrderListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.repairOrderListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.repairOrderRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.repairOrderRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.repairOrderGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getRepairOrderListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'repairNumber',
                "caption":   lang.REPAIR_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBERS,
            },
            {
                "alignment": 'center',
                "dataField": 'problemDescription',
                "caption":   lang.PROBLEM_DESC,
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.LAST_OPERATION,
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER_NUM,
            },
            {
                "alignment": 'center',
                "dataField": 'serviceRequestNumber',
                "caption":   lang.SERVICE_REQ_NUM,
            },
            {
                "alignment": 'center',
                "dataField": 'requestType',
                "caption":   lang.REQUEST_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateCreated',
                "caption":   lang.DATE_CREATED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateClosed',
                "caption":   lang.DATE_CLOSED,
            },
            {
                "alignment": 'center',
                "dataField": 'resolveByDate',
                "caption":   lang.RESOLVE_BY_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'promiseDate',
                "caption":   lang.PROMISE_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang.UNIT_OF_MESURE,
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyReceived',
                "caption":   lang.QTY_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyShipped',
                "caption":   lang.QTY_SHIPPED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyInWip',
                "caption":   lang.QTY_IN_WIP,
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_MODIFIED,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED,
            },

        ];

        return this.columns;
    }

    repairOrderGridClickOK() {
        parentScope.repairOrderFindFormGridClickOK(this.repairOrderRowData);
        angular.element('#repairOrderQuery').modal('hide');
    }

    repairOrderGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.repairOrderRowData = {};
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        if ( dateObj ) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            let frmtDate = (month + '/' + day + '/' +  year);
            return frmtDate;
        } else {
            return null;
        }
    }
}

export function openRepairOrderFindForm(pageScope) {
    angular.element('#repairOrderQueryTab').trigger('click');
    parentScope = pageScope;
}

export default RepairOrderFindFormController;