// LINT_TAG 5855A9AC763FA2B27EBEE53BEF113700CD1CA10D0C959D3AF0E1638B41E3EB3F
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import moment from 'moment';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    gridGetRowIndexByKey
} from '../../grid/grid.controller';
var parentScope = {};
var currentScope = {};
var multiSelect = false;
import Enums from '../enums';
import {
    openPartNumberFindForm
} from "../partNumberFindForm/partNumberFindForm.controller";
import {
    openCustomerFindForm
} from "../customerFindForm/customerFindForm.controller";
import {
    openProductGroupFindForm
} from "../productGroupFindForm/productGroupFindForm.controller";
import {
    openProgramFindForm
} from "../programFindForm/programFindForm.controller";
import {
    openProjectFindForm
} from "../projectFindForm/projectFindForm.controller";

class ComplaintFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService) {
        this.timeout = $timeout;
        this.name = 'complaintFindForm';
        this.dataService = dataService;
        this.complaintListGridContainer = 'FindFormComplaintListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.enums = new Enums();
        currentScope = this;
        this.initialize();
    }

    initialize() {
        $('#complaintFindFormQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#complaintFindFormQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#complaintFindFormQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#complaintFindFormQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.complaintListGridConfig = this.getComplaintListGridConfig();
        this.complaintListGridData = [];
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.chNumberMRUValues = this.dataService.getMRUList("chNumberMRU");
        this.findForm = {};
    }

    findComplaint() {
        angular.element('#complaintFindFormListTab').trigger('click');
        let chDateCreatFrom = angular.copy(this.findForm.chDateCreatFrom);
        let chDateCreatTo = angular.copy(this.findForm.chDateCreatTo);
        let dateModifiedFrom = angular.copy(this.findForm.dateModifiedFrom);
        let dateModifiedTo = angular.copy(this.findForm.dateModifiedTo);

        if (chDateCreatFrom && !chDateCreatTo) {
            chDateCreatTo = chDateCreatFrom;
        } else if (!chDateCreatFrom && chDateCreatTo) {
            chDateCreatFrom = chDateCreatTo;
        }
        if (dateModifiedFrom && !dateModifiedTo) {
            dateModifiedTo = dateModifiedFrom;
        } else if (!dateModifiedFrom && dateModifiedTo) {
            dateModifiedFrom = dateModifiedTo;
        }

        chDateCreatTo = chDateCreatTo ? moment(new Date(chDateCreatTo)).add(1, 'days').subtract(1, 'second').toDate() : null;
        dateModifiedTo = dateModifiedTo ? moment(new Date(dateModifiedTo)).add(1, 'days').subtract(1, 'second').toDate() : null;

        if (this.findForm.partNumber) {
            this.dataService.addMRUEntry("partNumberMRU", this.findForm.partNumber);
        }
        if (this.findForm.chnumber) {
            this.dataService.addMRUEntry("chNumberMRU", this.findForm.chnumber);
        }

        this.complaintListGridData = [];
        let params = {
            "chnumber":         this.findForm.chnumber,
            "chSummary":        this.findForm.chSummary,
            "chType":           this.findForm.chType,
            "customerNumber":   this.findForm.customerNumber,
            "partNumber":       this.findForm.partNumber,
            "productGroup":     this.findForm.productGroup,
            "project":          this.findForm.project,
            "programCode":      this.findForm.programCode,
            "chDateCreatFrom":  chDateCreatFrom,
            "chDateCreatTo":    chDateCreatTo,
            "dateModifiedFrom": dateModifiedFrom,
            "dateModifiedTo":   dateModifiedTo,
            "businessUnit":     this.userData.businessUnit
        };

        this.dataService.findFormGetComplaintList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.complaintListGridData = data.data.complaintList;
            }
        });
    }

    getComplaintListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getComplaintListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.complaintListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.complaintListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.complaintListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.complaintRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.complaintRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.complaintGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getComplaintListGridColumns(lang) {
        this.columns = [ {
            "alignment": 'center',
            "dataField": 'chnumber',
            "caption":   lang.CH_NUMBER,
        },
        {
            "alignment": 'center',
            "dataField": 'chSummary',
            "caption":   lang.SUMMARY,
        },
        {
            "alignment": 'center',
            "dataField": 'customerNumber',
            "caption":   lang.CUSTOMER,
        },
        {
            "alignment": 'center',
            "dataField": 'chType',
            "caption":   lang.CH_TYPE,
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang.PART_NUMBER,
        },
        {
            "alignment": 'center',
            "dataField": 'chDateCreat',
            "dataType":  'date',
            "caption":   lang.DATE_CREATED
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'date',
            "caption":   lang.DATE_MODIFIED
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        }
        ];
        return this.columns;
    }

    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    complaintGridClickOK() {
        if (!multiSelect) {
            parentScope.complaintFindFormGridClickOK(this.complaintRowData);
        } else {
            let getSelectedRowsData = gridGetSelectedRowKeys(this.complaintListGridContainer);
            parentScope.complaintFindFormGridMultipleClickOK(getSelectedRowsData);
        }
        angular.element('#complaintFindFormQuery').modal('hide');
    }

    complaintGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.complaintRowData = {};
    }

    dateChanged(dateField) {
        if ((this.findForm.chDateCreatFrom && this.findForm.chDateCreatTo && this.findForm.chDateCreatFrom > this.findForm.chDateCreatTo) ||
            (this.findForm.dateModifiedFrom && this.findForm.dateModifiedTo && this.findForm.dateModifiedFrom > this.findForm.dateModifiedTo)) {
            this.findForm[dateField] = null;
            let warningMessage = this.getVariMessage("FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this);
        angular.element("#partNumberQuery").on('hide.bs.modal', () => {
            angular.element('#complaintFindFormQueryTab').trigger('click');
            angular.element("#partNumberQuery").on('hide.bs.modal', () => {});
        });
    }

    partNumberFindFormGridClickOK(data) {
        this.findForm.partNumber = data[0].partNumber;
        angular.element("#partNumberQuery").modal('hide');
    }

    openCustomerFindForm() {
        angular.element("#customerQuery").modal('show');
        openCustomerFindForm(this);
        angular.element("#customerQuery").on('hide.bs.modal', () => {
            angular.element('#complaintFindFormQueryTab').trigger('click');
            angular.element("#customerQuery").on('hide.bs.modal', () => {});
        });
    }

    customerFindFormGridClickOK(data) {
        this.findForm.customerNumber = data[0].customer;
        angular.element("#customerQuery").modal('hide');
    }

    openProductGroupFindForm() {
        angular.element("#productGroupQuery").modal('show');
        openProductGroupFindForm(this);
        angular.element("#productGroupQuery").on('hide.bs.modal', () => {
            angular.element('#complaintFindFormQueryTab').trigger('click');
            angular.element("#productGroupQuery").on('hide.bs.modal', () => {});
        });
    }

    productGroupFindFormGridClickOK(data) {
        this.findForm.productGroup = data[0].productGroup;
        angular.element("#productGroupQuery").modal('hide');
    }

    openProgramFindForm() {
        angular.element("#programQuery").modal('show');
        openProgramFindForm(this);
        angular.element("#programQuery").on('hide.bs.modal', () => {
            angular.element('#complaintFindFormQueryTab').trigger('click');
            angular.element("#programQuery").on('hide.bs.modal', () => {});
        });
    }

    programFindFormGridClickOK(data) {
        this.findForm.programCode = data[0].programCode;
        angular.element("#programQuery").modal('hide');
    }

    openProjectFindForm() {
        angular.element("#projectQuery").modal('show');
        openProjectFindForm(this);
        angular.element("#projectQuery").on('hide.bs.modal', () => {
            angular.element('#complaintFindFormQueryTab').trigger('click');
            angular.element("#projectQuery").on('hide.bs.modal', () => {});
        });
    }

    projectFindFormGridClickOK(data) {
        this.findForm.project = data[0].project;
        this.findForm.contract = data[0].contract;
        this.findForm.priorityRating = data[0].priorityRating;
        angular.element("#projectQuery").modal('hide');
    }

    getVariMessage(message) {
        return this.vari[0][message] ? this.vari[0][message] : message;
    }
}

export function openComplaintFindForm(pageScope, selectionModeMultiple) {
    angular.element('#complaintFindFormQuery').modal('show');
    angular.element('#complaintFindFormQueryTab').trigger('click');
    parentScope = pageScope;
    multiSelect = selectionModeMultiple ? true : false;
    currentScope.initialize();
}

export default ComplaintFindFormController;
