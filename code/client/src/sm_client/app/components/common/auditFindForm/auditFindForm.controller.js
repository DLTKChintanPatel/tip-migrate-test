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

        const dummySupplierMRUValues = ['a', 'b'];
        const supplierPromise = new Promise((resolve, reject) => {
            resolve(dummySupplierMRUValues);
        });

        supplierPromise.then(data => {
            this.findForm.supplierMRUValues = data;
        });

        const dummyPartNumberMRUValues = ['a', 'b'];
        const partNumberPromise = new Promise((resolve, reject) => {
            resolve(dummyPartNumberMRUValues);
        });

        partNumberPromise.then(data => {
            this.findForm.partNumberMRUValues = data;
        });

        const dummyCommodityMRUValues = ['a', 'b'];
        const commodityPromise = new Promise((resolve, reject) => {
            resolve(dummyCommodityMRUValues);
        });

        commodityPromise.then(data => {
            this.findForm.commodityMRUValues = data;
        });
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
            sequenceNumber: this.findForm.sequenceNumber,
            // More params need to be added after server side is complete
        };

        /// Here dataservice should be called after the server side implementation is done

        const dummyData = [{
            sequenceNumber: 0,
            supplier: 'asldfkj',
            factoryCode: '123',
            locationCode: '234',
            dateStarted: 'asdf',
            dateCompleted: 'asdf',
            dateModified: 'asdf',
            customer: 'asdlkfj',
            programCode: 'asdklfj',
            project: 'asdfkj'
        }, {
            sequenceNumber: 1,
            supplier: 'asldfkj',
            factoryCode: '123',
            locationCode: '234',
            dateStarted: 'asdf',
            dateCompleted: 'asdf',
            dateModified: 'asdf',
            customer: 'asdlkfj',
            programCode: 'asdklfj',
            project: 'asdfkj'
        }];

        const dataServicePromise = new Promise((resolve, reject) => {
            resolve(dummyData);
        });

        dataServicePromise.then(data => {
            this.auditListGridData = data;
            if (!this.auditListGridData || !(this.auditListGridData.length > 0)) {
                this.isOKDisabled = true
            }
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
                dataField: 'sequenceNumber',
                caption: 'Sequence Number'
            },
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption: 'Factory Code'
            },
            {
                alignment: 'center',
                dataField: 'locationCode',
                caption: 'Location Code'
            },
            {
                alignment: 'center',
                dataField: 'dateStarted',
                caption: 'Date Started'
            },
            {
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: 'Date Completed'
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: 'Date Modified'
            },
            {
                alignment: 'center',
                dataField: 'customer',
                caption: 'Customer'
            },
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: 'Program Code'
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: 'Project'
            }
        ];
        return columns;
    }

    clickAuditOkFunction() {
        let dataGrid = getGridInstance(this.auditListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.auditFindFormGridClickOK(selectedRows)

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
    }

    locationFindFormGridClickOK(rowData) {
        this.findForm.locationCode = rowData[0].locateCode;
        angular.element('#locationQuery').modal('hide');
    }

    openFactoryFindForm() {
        openFactoryFindForm(this);
    }

    factoryFindFormGridClickOK(rowData) {
        this.findForm.factoryCode = rowData[0].factoryCode;
        angular.element('#factoryQuery').modal('hide');
    }

    openProgramFindForm() {
        angular.element('#auditQuery').modal('hide');
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this);
    }

    programFindFormGridClickOK(rowData) {
        this.findForm.programCode = rowData[0].programCode;
        angular.element('#programQuery').modal('hide');
        angular.element('#auditQuery').modal('show');
    }

    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(rowData) {
        this.findForm.customer = rowData[0].customer;
        angular.element('#customerQuery').modal('hide');
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }

    projectFindFormGridClickOK(rowData) {
        this.findForm.project = rowData[0].project;
        angular.element('#projectQuery').modal('hide');
    }

    openPartGroupFindForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
    }

    partGroupFindFormGridClickOK(rowData) {
        this.findForm.partGroup = rowData[0].partGroup;
        angular.element('#partGroupQuery').modal('hide');
    }

    openPartNumberFindForm() {
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this);
    }

    partNumberFindFormGridClickOK(rowData) {
        this.findForm.partNumber = rowData[0].partNumber;
        angular.element('#partNumberQuery').modal('hide');
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(rowData) {
        this.findForm.supplier = rowData[0].supplier;
        angular.element('#supplierQuery').modal('hide');
    }

    openCommodityFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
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
