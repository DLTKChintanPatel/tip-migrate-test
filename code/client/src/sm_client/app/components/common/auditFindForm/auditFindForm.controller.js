// LINT_TAG A161C65CF90421AAFE4B064D6AF54501A28DDC94773366A786CD484E9007264E
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import {getGridInstance} from '../../grid/grid.controller';
import {openLocationFindForm} from '../locationFindForm/locationFindForm.controller'
import {openFactoryFindForm} from '../factoryFindForm/factoryFindForm.controller'
import {openCustomerFindForm} from '../customerFindForm/customerFindForm.controller'
import {openProgramFindForm} from '../programFindForm/programFindForm.controller';
import {openProjectFindForm} from '../projectFindForm/projectFindForm.controller'
import {openPartGroupFindForm} from '../partGroupFindForm/partGroupFindForm.controller';
import {openSupplierFindForm} from '../supplierFindForm/supplierFindForm.controller';
import {openPartNumberFindForm} from '../partNumberFindForm/partNumberFindForm.controller';
import {openCommodityFindForm} from '../commodityFindForm/commodityFindForm.controller';

let parentScope = {};
let multiSelect = false;

//Possible module types [AM,CA,CH,DM,GT,IP,NC,RI,SN,TM]

class AuditFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'auditFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.auditListGridContainer = 'auditListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();

    }

    initialize() {
        this.auditListGridConfig = this.getAuditListGridConfig();
        this.auditListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;

        this.findForm.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.findForm.commodityMRUValues = this.dataService.getMRUList('commodityCodeMRU');
        this.findForm.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true
        }
        return false
    }

    findAudits() {
        angular.element('#findAudResult').trigger('click');
        this.auditListGridData = [];

        let params = {
            amsn: this.findForm.sequenceNumber,
            supplier: this.findForm.supplier,
            factoryCode: this.findForm.factoryCode,
            location: this.findForm.locationCode,
            dateStartedFrom: this.findForm.dateStartedFrom,
            dateStartedTo: this.findForm.dateStartedTo,
            dateCompletedFrom: this.findForm.dateCompletedFrom,
            dateCompletedTo: this.findForm.dateCompletedTo,
            dateModifiedFrom: this.findForm.dateModifiedFrom,
            dateModifiedTo: this.findForm.dateModifiedTo,
            customerNumber: this.findForm.customer,
            programCode: this.findForm.programCode,
            project: this.findForm.project,
            partNumber: this.findForm.partNumber,
            commRefNumb: this.findForm.commodityCode,
            partGroup: this.findForm.partGroup,
            businessUnit: this.userData.businessUnit
        };

        /// Here dataservice should be called after the server side implementation is done

        this.dataService
            .getAuditListFindForm(params)
            .then(data => {
                this.auditListGridData = data.data.auditList;
            })
    }

    getAuditListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getAuditListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results'
        };
        gridConfig['height'] = 320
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
            this.auditRowData = e.data;
        };
        return gridConfig;
    }

    getAuditListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'amsn',
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption: lang.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'dateStarted',
                caption: lang.DATE_STARTED
            },
            {
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: lang.DATE_COMPLETED
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_MODIFIED
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang.CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: lang.PROGRAM_CODE
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            }
        ];
        return columns;
    }

    clickAuditOkFunction() {
        let dataGrid = getGridInstance(this.auditListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.auditFindFormGridClickOK(selectedRows);
    }

    auditGridClickCancel() {
        this.clearFields();
        if (parentScope.auditFindFormClickCancel) {
            parentScope.auditFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.auditRowData = {}
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this);
        angular.element('#locationQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#locationQuery').on('hide.bs.modal', () => {});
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
            angular.element('#factoryQuery').on('hide.bs.modal', () => {});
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
            angular.element('#programQuery').on('hide.bs.modal', () => {});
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
            angular.element('#customerQuery').on('hide.bs.modal', () => {});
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
            angular.element('#projectQuery').on('hide.bs.modal', () => {});
        });
    }

    projectFindFormGridClickOK(rowData) {
        this.findForm.project = rowData[0].project;
        angular.element('#projectQuery').modal('hide');
    }

    openPartGroupFindForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
        angular.element('#partGroupQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#partGroupQuery').on('hide.bs.modal', () => {});
        });
    }

    partGroupFindFormGridClickOK(rowData) {
        this.findForm.partGroup = rowData[0].partGroup;
        angular.element('#partGroupQuery').modal('hide');
    }

    openPartNumberFindForm() {
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this);
        angular.element('#partNumberQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#partNumberQuery').on('hide.bs.modal', () => {});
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
            angular.element('#supplierQuery').on('hide.bs.modal', () => {});
        });
    }

    supplierFindFormGridClickOK(rowData) {
        this.findForm.supplier = rowData[0].supplierNumber;
        angular.element('#supplierQuery').modal('hide');
    }

    openCommodityFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
        angular.element('#commodityQuery').on('hide.bs.modal', () => {
            angular.element('#findAudQuery').trigger('click');
            angular.element('#commodityQuery').on('hide.bs.modal', () => {});
        });
    }

    commodityFindFormGridClickOK(rowData) {
        this.findForm.commodityCode = rowData[0].commRefNum;
        angular.element('#commodityQuery').modal('hide');
    }
}

export function openAuditFindForm(pageScope, params) {
    angular.element('#findAudQuery').trigger('click');
    parentScope = pageScope;
}

export default AuditFindFormController;
