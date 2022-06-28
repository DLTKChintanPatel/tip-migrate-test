// LINT_TAG 9442E105D8162199727D36486CD3D37FA50C0E287D7022607A0F4027F3025AA7
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
import { openLocationFindForm } from '../locationFindForm/locationFindForm.controller';
import { openFactoryFindForm } from '../factoryFindForm/factoryFindForm.controller';
import { openCustomerFindForm } from '../customerFindForm/customerFindForm.controller';
import { openProgramFindForm } from '../programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../projectFindForm/projectFindForm.controller';
import { openPartGroupFindForm } from '../partGroupFindForm/partGroupFindForm.controller';
import { openSupplierFindForm } from '../supplierFindForm/supplierFindForm.controller';
import { openPartNumberFindForm } from '../partNumberFindForm/partNumberFindForm.controller';
import { openCommodityFindForm } from '../commodityFindForm/commodityFindForm.controller';
import moment from 'moment';

let parentScope = {};
let multiSelect = false;

class AuditFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'auditFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.auditListGridContainer = 'auditListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#auditQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#auditQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#auditQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#auditQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.auditListGridConfig = this.getAuditListGridConfig();
        this.auditListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;

        this.findForm.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.findForm.commodityMRUValues = this.dataService.getMRUList('commodityCodeMRU');
        this.findForm.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
    }

    findAudits() {
        angular.element('#findAudResult').trigger('click');
        if (this.findForm.partNumber) {
            this.dataService.addMRUEntry("partNumberMRU", this.findForm.partNumber);
        }
        if (this.findForm.commodityCode) {
            this.dataService.addMRUEntry("commodityCodeMRU", this.findForm.commodityCode);
        }
        if (this.findForm.supplier) {
            this.dataService.addMRUEntry("supplierMRU", this.findForm.supplier);
        }
        this.auditListGridData = [];

        let dateStartedFrom = angular.copy(this.findForm.dateStartedFrom);
        let dateStartedTo = angular.copy(this.findForm.dateStartedTo);
        let dateCompletedFrom = angular.copy(this.findForm.dateCompletedFrom);
        let dateCompletedTo = angular.copy(this.findForm.dateCompletedTo);
        let dateModifiedFrom = angular.copy(this.findForm.dateModifiedFrom);
        let dateModifiedTo = angular.copy(this.findForm.dateModifiedTo);

        if (dateStartedFrom && !dateStartedTo) {
            dateStartedTo = new Date(moment(dateStartedFrom).add(1, 'd').toString());
        } else if (!dateStartedFrom && dateStartedTo) {
            dateStartedFrom = newDate(moment(dateStartedTo).add(1, 'd').toString());
        }

        if (dateCompletedFrom && !dateCompletedTo) {
            dateCompletedTo = new Date(moment(dateCompletedFrom).add(1, 'd').toString());
        } else if (!dateCompletedFrom && dateCompletedTo) {
            dateCompletedFrom = new Date(moment(dateCompletedTo).add(1, 'd').toString());
        }

        if (dateModifiedFrom && !dateModifiedTo) {
            dateModifiedTo = new Date(moment(dateModifiedFrom).add(1, 'd').toString());
        } else if (!dateModifiedFrom && dateModifiedTo) {
            dateModifiedFrom = new Date(moment(dateModifiedTo).add(1, 'd').toString());
        }

        let params = {
            "amsn":              this.findForm.sequenceNumber,
            "supplier":          this.findForm.supplier,
            "factoryCode":       this.findForm.factoryCode,
            "location":          this.findForm.locationCode,
            "dateStartedFrom":   dateStartedFrom ? dateStartedFrom.toLocaleDateString() : null,
            "dateStartedTo":     dateStartedTo ? dateStartedTo.toLocaleDateString() : null,
            "dateCompletedFrom": dateCompletedFrom ? dateCompletedFrom.toLocaleDateString() : null,
            "dateCompletedTo":   dateCompletedTo ? dateCompletedTo.toLocaleDateString() : null,
            "dateModifiedFrom":  dateModifiedFrom ? dateModifiedFrom.toLocaleDateString() : null,
            "dateModifiedTo":    dateModifiedTo ? dateModifiedTo.toLocaleDateString() : null,
            "customerNumber":    this.findForm.customer,
            "programCode":       this.findForm.programCode,
            "project":           this.findForm.project,
            "partNumber":        this.findForm.partNumber,
            "commRefNumb":       this.findForm.commodityCode,
            "partGroup":         this.findForm.partGrp,
            "businessUnit":      this.userData.businessUnit
        };

        this.dataService
            .getAuditListFindForm(params)
            .then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#auditQuery').modal('hide');
                    angular.element('#warningMess').modal('show');
                } else {
                    this.auditListGridData = data.data.auditList;
                    if (!this.auditListGridData || this.auditListGridData.length == 0) {
                        this.isOKDisabled = true;
                    } else {
                        this.isOKDisabled = false;
                    }
                }
            });
    }

    getAuditListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getAuditListGridColumns(this.vari[0]);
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
                getGridInstance(this.auditListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.auditListGridContainer).option('selection.mode', 'single');
            }
            let dataGrid = getGridInstance(this.auditListGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.auditRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.auditRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickAuditOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getAuditListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'amsn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateStarted',
                "dataType":  'date',
                "caption":   lang.DATE_STARTED
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            }
        ];
        return columns;
    }

    clickAuditOkFunction() {
        angular.element('#auditQuery').modal('hide');
        let dataGrid = getGridInstance(this.auditListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.auditFindFormGridClickOK(selectedRows);
    }

    auditGridClickCancel() {
        this.clearFields();
        if (parentScope.auditFindFormClickCancel) {
            parentScope.auditFindFormClickCancel();
            angular.element('#auditQuery').modal('hide');
        }
    }

    clearFields() {
        this.findForm = {};
        this.auditRowData = {};
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this);
        angular.element('#locationQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#locationQuery').on('hide.bs.modal', () => {
            });
        });
    }

    locationFindFormGridClickOK(rowData) {
        this.findForm.locationCode = rowData[0].locateCode;
        angular.element('#locationQuery').modal('hide');
    }

    openFactoryFindForm() {
        openFactoryFindForm(this);
        angular.element('#factoryQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#factoryQuery').on('hide.bs.modal', () => {
            });
        });
    }

    factoryFindFormGridClickOK(rowData) {
        this.findForm.factoryCode = rowData[0].factoryCode;
        angular.element('#factoryQuery').modal('hide');
    }

    openProgramFindForm() {
        angular.element('#auditQuery').modal('hide');
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this);
        angular.element('#programQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#auditQuery').modal('show');
            angular.element('#programQuery').on('hide.bs.modal', () => {
            });
        });
    }

    programFindFormGridClickOK(rowData) {
        this.findForm.programCode = rowData[0].programCode;
        angular.element('#programQuery').modal('hide');
        angular.element('#auditQuery').modal('show');
    }

    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
        angular.element('#customerQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#customerQuery').on('hide.bs.modal', () => {
            });
        });
    }

    customerFindFormGridClickOK(rowData) {
        this.findForm.customer = rowData[0].customer;
        angular.element('#customerQuery').modal('hide');
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
        angular.element('#projectQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#projectQuery').on('hide.bs.modal', () => {
            });
        });
    }

    projectFindFormGridClickOK(rowData) {
        this.findForm.project = rowData[0].project;
        this.findForm.contract = rowData[0].contract;
        this.findForm.priorityRating = rowData[0].priorityRating;
        angular.element('#projectQuery').modal('hide');
    }

    openPartGroupFindForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
        angular.element('#partGroupQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#partGroupQuery').on('hide.bs.modal', () => {
            });
        });
    }

    partGroupFindFormGridClickOK(rowData) {
        this.findForm.partGrp = rowData[0].partGroup;
        angular.element('#partGroupQuery').modal('hide');
    }

    openPartNumberFindForm() {
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this);
        angular.element('#partNumberQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#partNumberQuery').on('hide.bs.modal', () => {
            });
        });
    }

    partNumberFindFormGridClickOK(rowData) {
        this.findForm.partNumber = rowData[0].partNumber;
        angular.element('#partNumberQuery').modal('hide');
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
        angular.element('#supplierQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#supplierQuery').on('hide.bs.modal', () => {
            });
        });
    }

    supplierFindFormGridClickOK(rowData) {
        this.findForm.supplier = rowData.supplierNumber;
        angular.element('#supplierQuery').modal('hide');
    }

    openCommodityFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
        angular.element('#commodityQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#commodityQuery').on('hide.bs.modal', () => {
            });
        });
    }

    commodityFindFormGridClickOK(rowData) {
        this.findForm.commodityCode = rowData[0].commRefNum;
        angular.element('#commodityQuery').modal('hide');
    }
}

export function openAuditFindForm(pageScope, multiSelectionMode) {
    angular.element('#auditQuery').modal('show');
    angular.element('#findAudQuery').trigger('click');
    parentScope = pageScope;
    if (multiSelectionMode) {
        multiSelect = multiSelectionMode;
    } else {
        multiSelect = false;
    }
}

export default AuditFindFormController;
