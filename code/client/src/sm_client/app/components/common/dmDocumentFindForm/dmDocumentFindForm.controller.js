// LINT_TAG 791B7249B7FAD9F40E71C26E7C6F0C0C3D3B2FD4B5509272E6B39D098339303A
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import ComponentController from '../../components.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class DmDocumentFindFormController extends ComponentController {
	constructor($stateParams, $state, $q, $scope, dataService) {
        super('dmDocumentFindForm', dataService, $state, $q, $scope);
        this.name = 'dmDocumentFindForm';
        this.dataService = dataService;
        this.dmDocumentListGridContainer = 'dmDocumentListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initializeForm();
    }
    
    initializeForm(){
        this.dmDocumentListGridConfig = this.getSupplierListGridConfig();
        this.dmDocumentListGridData = [];
        this.findForm ={};
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true;
        }
        return false;
    }

    findSuppliers(){
        angular.element('#supplierListTab').trigger('click');
        if(this.findForm.dateLastSurvayedFrom && !this.findForm.dateLastSurvayedTo){
            this.findForm.dateLastSurvayedTo = this.findForm.dateLastSurvayedFrom
        }
        this.dmDocumentListGridData = [];
        let params ={
            supplier:this.findForm.supplier,
            siteCode:this.findForm.siteCode,
            supplierName: this.findForm.supplierName,
            supplierName2: this.findForm.supplierName2,
            srCategory: this.findForm.srCategory,
            city: this.findForm.city,
            state: this.findForm.state,
            purchasingContact: this.findForm.purchasingContact,
            qualityContact: this.findForm.qualityContact,
            supplierType: this.findForm.supplierType,
            dateLastSurvayedFrom: this.findForm.dateLastSurvayedFrom ?  this.dateToFrmtDate(this.findForm.dateLastSurvayedFrom) : null,
            dateLastSurvayedTo: this.findForm.dateLastSurvayedTo ? this.dateToFrmtDate(this.findForm.dateLastSurvayedTo) : null,
            certified: this.findForm.certified == true ? 'T' : (this.findForm.certified == false ? 'F' : this.findForm.certified),
            mrpStatus: this.findForm.mrpStatus,
            mfgOnly: this.findForm.mfgOnly == true ? 'T' : (this.findForm.mfgOnly == false ? 'F' : this.findForm.mfgOnly),
            parentSupplierId: this.findForm.parentSupplierId,
            businessUnit: this.userData.businessUnit,
            subtierType:null
        }

        if(parentScope.name == "smAssociatedSubtiers"){
            params.subtierType = "subtier";
            params.mfgOnly = null;
            params.certified = null;
        }

        this.dataService.findSupplierList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            }
            else{
                this.dmDocumentListGridData = data.data.gVendorDataList;
            }
        });
    }

    getSupplierListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSupplierListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            var dataGrid = getGridInstance(this.dmDocumentListGridContainer);

            if (this.userData.activateSupplierBySiteCode && !dataGrid.columnOption('siteCode')) {
                dataGrid.addColumn(
                    {
                        alignment: 'center',
                        dataField: 'siteCode',
                        caption: this.vari[0].SITE_CODE,
                        visibleIndex: 2
                    }
                );
            }

            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.supplierRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.supplierRowData = e.data;
        }
        return gridConfig; 
    }

    getSupplierListGridColumns(lang){
        this.columns = [
            {
                alignment: 'center',
                dataField: 'supplierNumber',
                caption: lang.DM_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'vName',
                caption: lang.TITLE,
            },
            {
                alignment: 'center',
                dataField: 'enterprizeIdentifier',
                caption: lang.DOCUMENT_REVISION,
            },
            {
                id:"subtierType",
                alignment: 'center',
                dataField: 'subtierType',
                caption: lang.DM_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'vStatus',
                caption: lang.DM_CATEGORY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'parentVNumber',
                caption: lang.REFERENCE_DOCUMENT,
            },
            {
                alignment: 'center',
                dataField: 'toolMfgOnly',
                caption: lang.FACTORY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'issuingAgencyCode',
                caption: lang.LOCATION_CODE,
            },
            {
                alignment: 'center',
                dataField: 'enterprizeIdentifier',
                caption: lang.KEYWORD,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
        ]

        return this.columns;
    }

    supplierGridClickOK(){
        parentScope.dmDocumentFindFormGridClickOK(this.supplierRowData);
        parentScope.validateSupplierAndGetSiteCodes();
    }

    supplierGridClickCancel(){
        this.clearFields();
        if(parentScope.dmDocumentFindFormClickCancel) {
            parentScope.dmDocumentFindFormClickCancel();
        }
    }

    clearFields(){
        this.findForm ={}
        this.supplierRowData = {}
    }
}

export function openSupplierFindForm(pageScope){
    angular.element('#supplierQueryTab').trigger('click');
    parentScope = pageScope;
    // console.log(parentScope.getMultiPartObjectFromThis(fieldName));
}

export default SupplierFindFormController;