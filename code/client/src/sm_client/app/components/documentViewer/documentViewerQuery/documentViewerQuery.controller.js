// LINT_TAG 7ED4504039384B85CD75DEC752D9CB42A63E68FC7204AF35E5B48D1756C10251
'use strict';
import $log from 'hlog';
import DocumentViewerController from '../documentViewer.controller';
import GridController from '../../grid/grid.controller';
import moment from 'moment';
import lodash from 'lodash';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openDepartmentFindForm } from '../../common/departmentFindForm/departmentFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openDMCategoryFindForm } from '../../common/dmCategoryFindForm/dmCategoryFindForm.controller';
import { openDmTypeFindForm } from '../../common/dmTypeFindForm/dmTypeFindForm.controller';
import { openkeywordFindForm } from '../../common/keywordFindForm/keywordFindForm.controller';

class DocumentViewerQueryController extends DocumentViewerController {
    constructor(documentViewerQueryService, dataService, $state, documentviewerdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('documentViewerQuery', dataService, documentviewerdomain, documentViewerQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.service = documentViewerQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.initMiscProperties();
        this.currentSelectedBusinessUnits = [];
        this.dmViewerBusinessUnitListGridContainer = this.enums.DM_VIEWR_BUSINESS_UNIT_GRID_CONTAINER;
        this.vari = this.dataService.returnLanguage();
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("documentViewerQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.activate();
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(self);
        if (this.userData) {
            this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
            this.dmNumberMRUValues = this.dataService.getMRUList("dmNumberMRU");
            this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        }
        this.getDmTypeListForDMViewerQuery();
    }

    initMiscProperties() {
        this.dataObject = {};
        this.userData = {};
    }

    activate() {
        super.activate();
        this.userData = this.dataService.getUser() ? this.dataService.getUser().getUserData() :  null;
        if (this.domain.getDmPwadmin()) {
            this.dmPwadmin = this.domain.getDmPwadmin();
        } else {
            this.getPwadmin();
        }
    }

    queryButtonClick(lang) {
        if (this.userData) {
            this.queryApply(lang);
        } else {
            this.openBusinessUnitModal();
        }
    }

    openBusinessUnitModal() {
        this.dmViewerBusinessUnitListGridConfig = this.getBusinessUnitGridConfig();
        this.getBusinessUnitList();
    }

    businessUnitModalClickOk() {
        if (!this.currentSelectedBusinessUnits || this.currentSelectedBusinessUnits.length == 0) {
            this.warningMessage = this.vari[0].PLEASE_SELECT_AT_LEAST_ONE_BUSINESS_UNIT;
            angular.element( '#warningMess' ).modal( 'show' );
        } else {
            angular.element( '#dmViewerBusinessUnitModal' ).modal( 'hide' );
            this.queryApply(this.vari[0]);
        }
    }

    queryApply(lang) {
        var self = this;
        if (this.userData) {
            if (this.dataObject.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.dataObject.partNumber);
            }
            if (this.dataObject.dmDocumentNumber) {
                this.dataService.addMRUEntry('dmNumberMRU', this.dataObject.dmDocumentNumber);
            }
            if (this.dataObject.customer) {
                this.dataService.addMRUEntry('customerNumberMRU', this.dataObject.customer);
            }
        }
        let params = this.setBaseParams();
        this.service.retriveDMDocuments(params).then(dmDocRtn => {
            $log.info( 'DMViewerQueryResult Received: ', dmDocRtn.data );
            let data = dmDocRtn.data;
            if ( data.message ) {
                // error message
                if ( lang[data.message] ) {
                    self.warningMessage = lang[data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.domain.dmViewerListGridData = data.resultList;
                this.$state.go(this.userData ?  "app.documentviewer.documentviewerlist" : "app.unauthorizeddocumentviewer.unauthorizeddocumentviewerlist");
            }
        });
    }

    insertPartNumber () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.dataObject.partNumber = selectedRow[0].partNumber;
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.dataObject.customer = selectedRow[0].customer;
    }

    openCaSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( supplierRowData ) {
        //To differentiate incase of mutiple supplier fields, set a flag and then assign the value
        this.dataObject.supplier = supplierRowData.supplierNumber;
    }

    openProjectFindForm () {
        let findFormParams = {};
        findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;
        findFormParams.programCode = this.dataObject.programCode;

        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this, findFormParams );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.dataObject.project = selectedRow[0].project;
        this.dataObject.contract = selectedRow[0].contract;
        this.dataObject.priorityRating = selectedRow[0].priorityRating;
    }

    openContractFindForm () {
        angular.element( '#contractQuery' ).modal( 'show' );
        openContractFindForm( this );
    }

    contractFindFormGridClickOK ( selectedRows ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.dataObject.contract = selectedRows[0].contract;
    }

    openProgramFindForm () {
        let findFormParams = {};
        findFormParams.moduleType = "";
        findFormParams.useContractToProgram = 'F'; // Need to discuss for this param //this.ncType.useContractToProgram;
        findFormParams.contract = this.dataObject.contract;
        findFormParams.useProjectToProgram = 'F'; // Need to discuss for this param //this.ncType.useProjectToProgram;
        findFormParams.project = this.dataObject.project;

        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this, findFormParams );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.dataObject.programCode = selectedRow[0].programCode;
    }

    openKeywordFindForm() {
        angular.element('#keywordQueryDm').modal('show');
        openkeywordFindForm(this);
    }

    keywordFindFormGridClickOK(selectedRows) {
        this.dataObject.keyword = selectedRows[0].keyword;
        angular.element('#keywordQueryDm').modal('hide');
    }

    openLocationForm () {
        angular.element( '#locationQuery' ).modal( 'show' );
        openLocationFindForm( this, null ); // Need to discuss for this param//enums.MODULE_NAME_NC
    }

    locationFindFormGridClickOK ( selectedRow ) {
        this.dataObject.locationCode = selectedRow[0].locateCode;
        angular.element( '#locationQuery' ).modal( 'hide' );
    }

    openFactoryFindForm () {
        openFactoryFindForm( this, "" ); // Need to discuss for this param //"NC"
    }

    factoryFindFormGridClickOK ( selectedRows ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.dataObject.factoryCode = selectedRows[0].factoryCode;
    }

    openDepartmentFindForm () {
        angular.element( '#departmentQuery' ).modal( 'show' );
        openDepartmentFindForm( this );
    }

    departmentFindFormGridClickOK ( selectedRows ) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        this.dataObject.departmentNumber = selectedRows[0].deptNumber;
    }

    openAuthorFindForm() {
        this.idSwitch = 'author';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    openAssignedToFindForm() {
        this.idSwitch = 'assignedTo';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    openOwnerFindForm() {
        this.idSwitch = 'owner';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        switch ( this.idSwitch ) {
            case 'author':
                this.dataObject.author = rowData[0].loginId;
                break;
            case 'owner':
                this.dataObject.owner = rowData[0].loginId;
                break;
            case 'assignedTo':
                this.dataObject.assignedTo = rowData[0].loginId;
                break;
            default:
        }
    }

    openDmTypeFindForm () {
        angular.element( '#dmTypeFormQuery' ).modal( 'show' );
        openDmTypeFindForm( this );
    }

    dmTypeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#dmTypeFormQuery' ).modal( 'hide' );
        this.dataObject.dmType = selectedRow[0].dmTypeCode;
    }

    openDMCategoryFindForm () {
        angular.element( '#dmCategoryQuery' ).modal( 'show' );
        openDMCategoryFindForm( this );
    }

    dmCategoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#dmCategoryQuery' ).modal( 'hide' );
        this.dataObject.dmCategoryCode = selectedRow[0].dmCategory;
    }

    getPwadmin () {
        if (this.userData) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.getDmPwAdmin(params)
                .then(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    } else {
                        this.domain.setDmPwadmin(data.data.dmPwadmin);
                        this.dmPwadmin = data.data.dmPwadmin;
                    }
                });
        }
    }

    setBaseParams() {
        let dateCreateFrom = angular.copy(this.dataObject.dateCreatedFrom);
        let dateCreateTo = angular.copy(this.dataObject.dateCreatedTo);
        let dateReleasedFrom = angular.copy(this.dataObject.dateReleasedFrom);
        let dateReleasedTo = angular.copy(this.dataObject.dateReleasedTo);
        let docReviewDateFrom = angular.copy(this.dataObject.docReviewDateFrom);
        let docReviewDateTo = angular.copy(this.dataObject.docReviewDateTo);

        if (dateCreateFrom && !dateCreateTo) {
            dateCreateTo = dateCreateFrom;
        } else if (!dateCreateFrom && dateCreateTo) {
            dateCreateFrom = dateCreateTo;
        }

        if (dateReleasedFrom && !dateReleasedTo) {
            dateReleasedTo = dateReleasedFrom;
        } else if (!dateReleasedFrom && dateReleasedTo) {
            dateReleasedFrom = dateReleasedTo;
        }

        if (docReviewDateFrom && !docReviewDateTo) {
            docReviewDateTo = docReviewDateFrom;
        } else if (!docReviewDateFrom && docReviewDateTo) {
            docReviewDateFrom = docReviewDateTo;
        }

        dateCreateTo = dateCreateTo ? moment(new Date(dateCreateTo)).add(1, 'days').subtract(1, 'second').toDate() : null;
        dateReleasedTo = dateReleasedTo ? moment(new Date(dateReleasedTo)).add(1, 'days').subtract(1, 'second').toDate() : null;
        docReviewDateTo = docReviewDateTo ? moment(new Date(docReviewDateTo)).add(1, 'days').subtract(1, 'second').toDate() : null;
        return {
            "loginId":             this.userData ? this.userData.loginId : null,
            "businessUnit":        this.userData ? this.userData.businessUnit : null,
            "dmsn":                this.dataObject.dmDocumentNumber ? this.dataObject.dmDocumentNumber : null,
            "documentIdentifier":  this.dataObject.identifier ? this.dataObject.identifier : null,
            "docTitle":            this.dataObject.title ? this.dataObject.title : null,
            "dmReferenceDoc":      this.dataObject.referenceDocument ? this.dataObject.referenceDocument : null,
            "dmTypeCode":          this.userData ? (this.dataObject.dmType ? this.dataObject.dmType : null) : (this.dataObject.dmType ? this.dataObject.dmType.code : null),
            "dmCategory":          this.dataObject.dmCategoryCode ? this.dataObject.dmCategoryCode : null,
            "deptNumber":          this.dataObject.departmentNumber ? this.dataObject.departmentNumber : null,
            "customerNumber":      this.dataObject.customer ? this.dataObject.customer : null,
            "docAuthor":           this.dataObject.author ? this.dataObject.author : null,
            "owner":               this.dataObject.owner ? this.dataObject.owner : null,
            "dateCreateTo":        dateCreateTo || null,
            "dateCreateFrom":      dateCreateFrom || null,
            "dateReleasedTo":      dateReleasedTo || null,
            "dateReleasedFrom":    dateReleasedFrom || null,
            "docReviewDateTo":     docReviewDateTo || null,
            "docReviewDateFrom":   docReviewDateFrom || null,
            "factoryCode":         this.dataObject.factoryCode ? this.dataObject.factoryCode : null,
            "location":            this.dataObject.locationCode ? this.dataObject.locationCode : null,
            "programCode":         this.dataObject.programCode ? this.dataObject.programCode : null,
            "keyword":             this.dataObject.keyword ? this.dataObject.keyword : null,
            "contract":            this.dataObject.contract ? this.dataObject.contract : null,
            "project":             this.dataObject.project ? this.dataObject.project : null,
            "priorityRating":      this.dataObject.priorityRating ? this.dataObject.priorityRating : null,
            "isDocSuperseded":     this.dataObject.docSuperseded == true ? 'T' : 'F',
            "isObsoleteDocument":  this.dataObject.showObsoleteDoc == true ? 'T' : 'F',
            "isFillInTemplate":    this.dataObject.docUsedAsTemplates == true ? 'T' : (this.dataObject.docUsedAsTemplates == false ? 'F' : this.dataObject.docUsedAsTemplates),
            "partNumber":          this.dataObject.partNumber ? this.dataObject.partNumber : null,
            "supplier":            this.dataObject.supplier ? this.dataObject.supplier : null,
            "siteCode":            this.dataObject.siteCode ? this.dataObject.siteCode : null,
            "showWhereUsed":       this.dataObject.showWhereUsed == true ? 'T' : (this.dataObject.showWhereUsed == false ? 'F' : this.dataObject.showWhereUsed),
            "isParentDocument":    this.dataObject.parentDoc == true ? 'T' : (this.dataObject.parentDoc == false ? 'F' : this.dataObject.parentDoc),
            "isOwnedByParent":     this.dataObject.isOwnedByparent == true ? 'T' : (this.dataObject.isOwnedByparent == false ? 'F' : this.dataObject.isOwnedByparent),
            "assignedTo":          this.dataObject.assignedTo ? this.dataObject.assignedTo : null,
            "authenticated":       !!this.userData,
            "businessUnits":       this.currentSelectedBusinessUnits,
            "supplierSiteCodeMap": this.userData ? this.userData.supplierSiteCodeMap : null,
            "fromDmViewer":        true
        };
    }

    clearAllFields() {
        this.dataObject.dmDocumentNumber = "";
        this.dataObject.identifier = "";
        this.dataObject.title = "";
        this.dataObject.referenceDocument = "";
        this.dataObject.dmType = "";
        this.dataObject.dmCategoryCode = "";
        this.dataObject.departmentNumber = "";
        this.dataObject.customer = "";
        this.dataObject.author = "";
        this.dataObject.owner = "";
        this.dataObject.dateCreated = "";
        this.dataObject.dateReleased = "";
        this.dataObject.datePeriodicReviewDue = "";
        this.dataObject.factoryCode = "";
        this.dataObject.locationCode = "";
        this.dataObject.programCode = "";
        this.dataObject.keyword = "";
        this.dataObject.contract = "";
        this.dataObject.project = "";
        this.dataObject.priorityRating = "";
        this.dataObject.docSuperseded = false;
        this.dataObject.showObsoleteDoc = false;
        this.dataObject.docUsedAsTemplates = undefined;
        this.dataObject.partNumber = "";
        this.dataObject.supplier = "";
        this.dataObject.siteCode = "";
        this.dataObject.showWhereUsed = undefined;
        this.dataObject.parentDoc = undefined;
        this.dataObject.isOwnedByparent = undefined;
        this.dataObject.assignedTo = "";
        this.dataObject.dateCreatedFrom = undefined;
        this.dataObject.dateCreatedTo = undefined;
        this.dataObject.dateReleasedFrom = undefined;
        this.dataObject.dateReleasedTo = undefined;
        this.dataObject.docReviewDateFrom = undefined;
        this.dataObject.docReviewDateTo = undefined;
    }

    getBusinessUnitList() {
        let self = this;
        let params = this.setBaseParams();
        this.service.getDmViewerBusinessUnitObjList(params)
            .then(data => {
                if (data.data.message) {
                    self.warningMessage = self.getVariMessage(data.data.message);
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    self.domain.businessUnitList = data.data.businessUnitList;
                    if (data.data.businessUnitList.length == 1) {
                        self.domain.dmViewerListGridData = data.data.resultList;
                        self.$state.go(self.userData ?  "app.documentviewer.documentviewerlist" : "app.unauthorizeddocumentviewer.unauthorizeddocumentviewerlist");
                    } else {
                        angular.element( '#dmViewerBusinessUnitModal' ).modal( 'show' );
                    }
                }
            });
    }

    getBusinessUnitGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.service.getBusinessUnitListGridColumns(this.vari[0]);
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 320;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        //  gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let businessUnitGridData = e.component.getVisibleRows().map(row => row.data);
            if (businessUnitGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    let indexes = [ 0 ];
                    if (this.dataObject.dmType) {
                        let idx = e.component.getVisibleRows().findIndex(row => row.data.businessUnit == this.dataObject.dmType.businessUnit);
                        if (idx != -1) {
                            indexes.push(idx);
                        }
                    }
                    e.component.selectRowsByIndexes(indexes);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if ( e.selectedRowsData &&  e.selectedRowsData.length > 0) {
                this.currentSelectedBusinessUnits = e.selectedRowsData.map(businessUnitObj => businessUnitObj.businessUnit);
            } else {
                this.currentSelectedBusinessUnits = [];
            }
        };
        return gridConfig;
    }

    getDmTypeListForDMViewerQuery() {
        if (!this.userData && lodash.isEmpty(this.domain.dmTypes)) {
            let params = {
                "forDmViewerQuery": true
            };
            this.service.getDmTypeList(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.dmTypes = lodash.map(data.dmTypeList, (row) => {
                        return {
                            "id": {
                                "code":         row.dmTypeCode,
                                "businessUnit": row.businessUnit
                            },
                            "name": row.dmTypeCode + " - " + row.businessUnit
                        };
                    });
                }
            });
        }
    }
}
export default DocumentViewerQueryController;
