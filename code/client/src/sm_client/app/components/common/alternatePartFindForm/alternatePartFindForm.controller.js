// LINT_TAG 21178F02214C8D265EA09AC1A267DD1A7A823F362B598CD83C619AB974FDC17B
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';

var parentScope = {};
var params = {};
var ffo;
var childScope = {};

class AlternatePartFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, dataService) {
        this.name = 'alternatePartFindForm';
        this.dataService = dataService;
        this.alternatePartListGridContainer = 'alternatePartListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
        this.$scope = $scope;
        this.$compile = $compile;
        ffo = this;

        $('#alternatePartQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#alternatePartQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#alternatePartQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#alternatePartQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });

        $scope.checkBoxToggled = function (e) {
            $log.info(e);
            if (e.value == undefined) {
                /**
                 * Return - in this case, else we get into a loop
                 *  and go out of stack.
                 */
                return;
            }
            if (e.previousValue) {
                /** Handles the case when the previous value is true */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": false
                });
            } else {
                if (e.previousValue === false) {
                    /** Handles the case when the previous value is defined and is false */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": undefined
                    });
                } else {
                    /** Handles the case when the previous value is undefined */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": true
                    });
                }
            }
        };
    }

    initialize() {
        this.alternatePartListGridConfig = this.getAlternatePartListGridConfig();
        this.alternatePartListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.supplierPartNumberMRUValues = this.dataService.getMRUList("supplierPartNumberMRU");
        this.supplierPartRevisionMRUValues = this.dataService.getMRUList("supplierPartRevisionMRU");
        this.manufacturerMRUValues = this.dataService.getMRUList("manufacturerMRU");
        this.manufacturerPartNumberMRUValues = this.dataService.getMRUList("manufacturerPartNumberMRU");
        this.manufacturerPartRevisionMRUValues = this.dataService.getMRUList("manufacturerPartRevisionMRU");
        this.alternatePartRowData = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    setup() {
        // if (this.isNullOrEmpty(params.partNumber)) {
        //     //parentScope.warningMessage = this.lang.ENTER_VALID_PART_NUMBER;

        //     //emit to component controller to set warning mess scope
        //     childScope.$emit("SET_WARNING_MESS", this.lang.ENTER_VALID_PART_NUMBER);
        //     angular.element('#alternatePartQuery').modal('hide');
        //     angular.element('#warningMess').modal('show');
        //     return false;
        // } else {
        this.findForm.partNumber = params.partNumber;
        //     return true;
        // }
    }

    findAlternatePart() {
        angular.element('#alternatePartListTab').trigger('click');

        if (this.findForm.partNumber) {
            this.dataService.addMRUEntry("partNumberMRU", this.findForm.partNumber);
        }
        if (this.findForm.supplier) {
            this.dataService.addMRUEntry("supplierMRU", this.findForm.supplier);
        }
        if (this.findForm.supplierPartNumber) {
            this.dataService.addMRUEntry("supplierPartNumberMRU", this.findForm.supplierPartNumber);
        }
        if (this.findForm.supplierPartRevision) {
            this.dataService.addMRUEntry("supplierPartRevisionMRU", this.findForm.supplierPartRevision);
        }
        if (this.findForm.manufacturer) {
            this.dataService.addMRUEntry("manufacturerMRU", this.findForm.manufacturer);
        }
        if (this.findForm.manufacturerPartNumber) {
            this.dataService.addMRUEntry("manufacturerPartNumberMRU", this.findForm.manufacturerPartNumber);
        }
        if (this.findForm.manufacturerPartRevision) {
            this.dataService.addMRUEntry("manufacturerPartRevisionMRU", this.findForm.manufacturerPartRevision);
        }

        this.alternatePartListGridData = [];
        let findParams = {
            "partNumber":          this.findForm.partNumber,
            "preferredPart":       this.findForm.preferred == true ? 'T' : this.findForm.preferred == false ? 'F' : null,
            "supplier":            this.findForm.supplier,
            "supplierPartNumber":  this.findForm.supplierPartNumber,
            "supplierPartRev":     this.findForm.supplierPartRevision,
            "manufacturer":        this.findForm.manufacturer,
            "mfgPartNumber":       this.findForm.manufacturerPartNumber,
            "mfgPartRev":          this.findForm.manufacturerPartRevision,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        this.dataService.findAlternatePartList(findParams).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.alternatePartListGridData = data.data.altItemList;
                var dataGrid = getGridInstance(this.alternatePartListGridContainer);
                dataGrid.refresh();
                if (!this.alternatePartListGridData || !(this.alternatePartListGridData.length > 0)) {
                    this.isOKDisabled = true;
                } else {
                    this.isOKDisabled = false;
                }
            }
        });
    }

    getAlternatePartListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getAlternatePartListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.alternatePartListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.alternatePartRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.alternatePartRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.alternatePartGridClickOK();
                }
            }
        };
        return gridConfig;
    }

    drilldownRevisedBy(index) {
        let datagrid = getGridInstance(this.alternatePartListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    getAlternatePartListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'altPartSeqNo',
                "caption":   lang.SN,
            },
            {
                "alignment": 'center',
                "dataField": 'preferredPart',
                "caption":   lang.PREFERRED,
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'supplierPartNumber',
                "caption":   lang.SUPPLIER_PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER,
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang.MANUFACTURER_PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartRev',
                "caption":   lang.MANUFACTURER_PART_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORGANIZATION,
            },
            {
                "alignment":     'center',
                "dataField":     'hostLastImportDate',
                "caption":       lang.HOST_LAST_IMPORT_DATE,
                "customizeText": cellInfo => this.dateToFrmtDate(cellInfo.value)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.whoModified) {
                        container.append(`${options.data.whoModified} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate ( dateObj ) {
        if ( dateObj ) {
            let date = new Date( dateObj );
            let str = "" + ( date.getMonth() + 1 );
            let pad = "00";
            let month = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getDate();
            let day = pad.substring( 0, pad.length - str.length ) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring( 0, pad.length - str.length ) + str;
            let frmtDate = ( month + '/' + day + '/' + year );
            return frmtDate;
        } else {
            return null;
        }
    }

    alternatePartGridClickOK() {
        parentScope.alternatePartGridClickOK(this.alternatePartRowData);
        angular.element('#alternatePartQuery').modal('hide');
    }

    alternatePartGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.alternatePartRowData = {};
    }

    queryPartNumber () {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK (rowsData) {
        if (rowsData && rowsData.length > 0 && rowsData[0] && rowsData[0].partNumber) {
            this.findForm.partNumber = rowsData[0].partNumber;
        }
    }

    queryManufacturer() {
        this.handleQuery('manufacturerQuery');
        openManufacturerFindForm(this);
    }

    manufacturerFindFormGridClickOK(rows) {
        this.findForm.manufacturer = this.singleValueFromArray(rows, 'manufacturer');
        this.handleOK('manufacturerQuery');
    }

    manufacturerFindFormClickCancel() {
        this.handleCancel('manufacturerQuery');
    }

    handleQuery(id) {
        angular.element(`#${id}`).modal('show');
    }

    handleOK(id) {
        angular.element(`#${id}`).modal('hide');
        setTimeout(() => {
            angular.element('#alternatePartQuery').modal('show');
            angular.element('#findAlternatePartQueryTab').trigger('click');
        }, 1);
    }

    handleCancel(id) {
        angular.element(`#${id}`).modal('hide');
        setTimeout(() => {
            angular.element('#alternatePartQuery').modal('show');
            angular.element('#findAlternatePartQueryTab').trigger('click');
        }, 1);
    }

    singleValueFromArray(array, field) {
        return array && array.length > 0 && array[0][field] != undefined && array[0][field] != null ? array[0][field] : "";
    }
}

export function openAlternatePartFindForm(pageScope, param, scope) {
    parentScope = pageScope;
    params.partNumber = param;
    childScope = scope;
    ffo.setup();

    angular.element('#alternatePartQuery').modal('show');
    angular.element('#alternatePartQueryTab').trigger('click');

    // if () {
    //openTab(event, 'findAlternatePartQuery');
    // }

    // angular.element('#alternatePartQueryTab').trigger('click');

    // if (isNullOrEmpty(partNumber)) {
    //     this.warningMessage = data.data.message;
    //     angular.element('#warningMess').modal('show');
    // } else {
    //     angular.element('#alternatePartQueryTab').trigger('click');
    //     parentScope = pageScope;

    // }
}

export default AlternatePartFindFormController;