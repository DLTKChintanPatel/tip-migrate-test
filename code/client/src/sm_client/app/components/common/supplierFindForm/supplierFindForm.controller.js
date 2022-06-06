// LINT_TAG 7AB66E20E8A8F565B585D5EAED92E7FD8EA1C74D108945F294EA46E98A23FE0C
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import ComponentController from '../../components.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var currentScope = null;

class SupplierFindFormController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        super('supplierFindForm', dataService, $state, $q, $scope);
        this.name = 'supplierFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.supplierListGridContainer = 'supplierListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initializeForm();
        currentScope = this;
    }

    initializeForm() {
        $('.modal2').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('.modal2').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('.modal2').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('.modal2').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.supplierListGridConfig = this.getSupplierListGridConfig();
        this.supplierListGridData = [];
        this.findForm = {};
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findSuppliers() {
        angular.element('#supplierListTab').trigger('click');
        if (this.findForm.dateLastSurvayedFrom && !this.findForm.dateLastSurvayedTo) {
            this.findForm.dateLastSurvayedTo = this.findForm.dateLastSurvayedFrom;
        }
        if (this.findForm.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.findForm.supplier);
        }
        this.supplierListGridData = [];
        let params = {
            "supplier":             this.findForm.supplier,
            "siteCode":             this.findForm.siteCode,
            "supplierName":         this.findForm.supplierName,
            "supplierName2":        this.findForm.supplierName2,
            "srCategory":           this.findForm.srCategory,
            "city":                 this.findForm.city,
            "state":                this.findForm.state,
            "purchasingContact":    this.findForm.purchasingContact,
            "qualityContact":       this.findForm.qualityContact,
            "supplierType":         this.findForm.supplierType,
            "dateLastSurvayedFrom": this.findForm.dateLastSurvayedFrom ?  this.dateToFrmtDate(this.findForm.dateLastSurvayedFrom) : null,
            "dateLastSurvayedTo":   this.findForm.dateLastSurvayedTo ? this.dateToFrmtDate(this.findForm.dateLastSurvayedTo) : null,
            "certified":            this.findForm.certified == true ? 'T' : (this.findForm.certified == false ? 'F' : this.findForm.certified),
            "mrpStatus":            this.findForm.mrpStatus,
            "mfgOnly":              this.findForm.mfgOnly == true ? 'T' : (this.findForm.mfgOnly == false ? 'F' : this.findForm.mfgOnly),
            "parentSupplierId":     this.findForm.parentSupplierId,
            "businessUnit":         this.userData.businessUnit,
            "subtierType":          null,
            "supplierSiteCodeMap":  this.userData.supplierSiteCodeMap,
            "useReqBuOnly":         this.findForm.useReqBuOnly
        };

        if (parentScope.name == "smAssociatedSubtiers") {
            params.subtierType = "subtier";
            params.mfgOnly = null;
            params.certified = null;
        }

        this.dataService.findSupplierList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.supplierListGridData = data.data.gVendorDataList;
            }
        });
    }

    getSupplierListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSupplierListGridColumns(this.vari[0]);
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
            if ( self.multi ) {
                e.component.option( 'selection.mode', 'multiple' );
            } else {
                e.component.option( 'selection.mode', 'single' );
            }
            if (self.userData.activateSupplierBySiteCode && !e.component.columnOption('siteCode')) {
                e.component.addColumn({
                    "alignment":    'center',
                    "dataField":    'siteCode',
                    "caption":      self.vari[0].SITE_CODE,
                    "visibleIndex": 2
                });
            }

            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                self.supplierRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.supplierRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.supplierGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getSupplierListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'supplierNumber',
                "caption":   lang.NUMBER,
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'siteCode',
            //     "caption":   lang.SITE_CODE,
            // },
            {
                "alignment": 'center',
                "dataField": 'vName',
                "caption":   lang.NAME,
            },
            {
                "id":        "subtierType",
                "alignment": 'center',
                "dataField": 'subtierType',
                "caption":   lang.SM_SUPPLIER_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'vStatus',
                "caption":   lang.MRP_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'parentVNumber',
                "caption":   lang.PARENT_SUPPLIER_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'toolMfgOnly',
                "caption":   lang.SUPPLIER_LIMITED_TO_TOOL_MANUFACTURING_ONLY,
            },
            {
                "alignment": 'center',
                "dataField": 'issuingAgencyCode',
                "caption":   lang.ISSUING_AGENCY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'enterprizeIdentifier',
                "caption":   lang.ENTERPRISE_IDENTIFIER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];

        return this.columns;
    }

    supplierGridClickOK() {
        if (this.siteReturn) {
            let dataGrid = getGridInstance(this.supplierListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            parentScope.siteCodeFindFormGridClickOK(selectedRows);
        } else if (this.multi) {
            let dataGrid = getGridInstance(this.supplierListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            parentScope.supplierFindFormGridClickMultiOK(selectedRows);
        } else {
            parentScope.supplierFindFormGridClickOK(this.supplierRowData);
            if (parentScope.validateSupplierAndGetSiteCodes) {
                parentScope.validateSupplierAndGetSiteCodes();
            }
        }
        angular.element('#supplierQuery').modal('hide');
    }

    supplierGridClickCancel() {
        this.clearFields();
        if (this.siteReturn && parentScope.siteCodeFindFormClickCancel) {
            parentScope.siteCodeFindFormClickCancel();
        } else if (parentScope.supplierFindFormClickCancel) {
            parentScope.supplierFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.supplierRowData = {};
    }

    getSupplierInfo() {
        let supplierDetails = {};
        supplierDetails.singleSupplier = !this.doesMultipleSupplierExist();
        if (supplierDetails.singleSupplier) {
            supplierDetails.supplier = this.userData.suppliers[0];
            supplierDetails.siteCode = this.userData.supplierSiteCodeMap[this.userData.suppliers[0]][0];
        }
        return supplierDetails;
    }

    doesMultipleSupplierExist() {
        if (!this.userData.suppliers || this.userData.suppliers.length == 0) {
            return false;
        }
        return this.userData.suppliers.length > 1 ? true :
            (this.userData.supplierSiteCodeMap[this.userData.suppliers[0]].length > 1 ? true : false);
    }
}

export function openSupplierFindForm(pageScope, params, multi, siteReturn) {
    angular.element('#supplierQueryTab').trigger('click');
    parentScope = pageScope;
    currentScope.multi = multi;
    currentScope.siteReturn = siteReturn;
    currentScope.findForm.mfgOnly = undefined;
    currentScope.mfgReadOnly = false;
    currentScope.readOnlySupplierAndSite = false;
    if (params) {
        if (params.mfgOnly) {
            currentScope.findForm.mfgOnly = true;
            currentScope.mfgReadOnly = true;
        }
        if (params.supplierId) {
            currentScope.findForm.supplier = params.supplierId;
            currentScope.findSuppliers();
        }
        currentScope.findForm.useReqBuOnly = params.useReqBuOnly;
    }
    if (pageScope.userData.restrictSupplier) {
        let supplierDetails = currentScope.getSupplierInfo();
        if (supplierDetails.singleSupplier) {
            currentScope.readOnlySupplierAndSite = true;
            currentScope.findForm.supplier = supplierDetails.supplier;
            currentScope.findForm.siteCode = supplierDetails.siteCode;
        }
    }

    // console.log(parentScope.getMultiPartObjectFromThis(fieldName));
}

export default SupplierFindFormController;