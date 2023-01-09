// LINT_TAG E2687333C62E969F16DA8DBA132C1A6D18B827587AFD1140ADB072638704BE7E
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../partNumberFindForm/partNumberFindForm.controller';
import { openLocationFindForm } from '../locationFindForm/locationFindForm.controller';
import { openDepartmentFindForm } from '../departmentFindForm/departmentFindForm.controller';
import { openLoginIdFindForm } from '../loginIdFindForm/loginIdFindForm.controller';
import { openCustomerFindForm } from '../customerFindForm/customerFindForm.controller';
import { openProjectFindForm } from '../projectFindForm/projectFindForm.controller';
import { openFactoryFindForm } from '../factoryFindForm/factoryFindForm.controller';
import { openProgramFindForm } from '../programFindForm/programFindForm.controller';
import { openContractFindForm } from '../contractFindForm/contractFindForm.controller';

var parentScope = {};
var dmTemp;

class DmDocumentFindFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        super( 'DmDocumentFindFormController', dataService, $state, $q, $scope );
        this.name = 'dmDocumentFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.scope = $scope;
        this.findFormLoaded = {};
        var generateUid = function (separator) {
            var delim = separator || "-";
            function S4() {
                return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
            }
            return (S4() + S4() + delim + S4() + delim + S4() + delim + S4() + delim + S4() + S4() + S4());
        };
        this.dmDocumentListGridContainer = 'dmDocumentListGridContainer' + generateUid('');
        this.methodTypes = [];
        this.setupDone = false;
        this.isOKDisabled = true;
        this.showDmDocumentFindForm = false;
        this.findDmDocumentQuery = true;
        this.findDmDocumentQueryResult = false;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.dmNumberMRUValues = this.dataService.getMRUList("dmNumberMRU");
        dmTemp = this;
        $('#dmDocumentFindFormModal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#dmDocumentFindFormModal').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#dmDocumentFindFormModal').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#dmDocumentFindFormModal').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    setup () {
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.findForm = {};
        this.dmDocumentListGridData = [];
        this.dmDocumentListGridConfig = this.getDmDocumentListGridConfig();
        this.dmTypeList = [];
        this.keywordList = [];
        this.dmCategoryList = [];
        this.populateDMTypeList();
        this.populateKeywordList();
        this.populateDMCategoryList();
    }

    cancel () {
        this.showDmDocumentFindForm = false;
        this.findDmDocumentQuery = true;
        this.findDmDocumentQueryResult = false;
    }

    populateDMTypeList () {
        this.dmTypeList = [ "" ].concat(this.userData.allowDenyMap.DMTypesView);
    }

    populateKeywordList () {
        this.keywordList = [ "" ];

        let params = {
            "rstatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getKeywordList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.keywordListData = data.data.gKeywordList;
                for (var i = 0; i < this.keywordListData.length; i++) {
                    this.keywordList.push(this.keywordListData[i].keyword);
                }
            }
        });
    }

    populateDMCategoryList () {
        this.dmCategoryList = [ "" ];

        let params = {
            "businessUnit": this.userData.businessUnit,
            "rstatus":      "A"
        };

        this.dataService.getDmCategoryList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.dmCategoryListData = data.data.dmCategoryList;
                for (var i = 0; i < this.dmCategoryListData.length; i++) {
                    this.dmCategoryList.push(this.dmCategoryListData[i].dmCategory);
                }
            }
        });
    }

    findDmDocument () {
        $log.info( "findDmDocument" );
        this.showDmDocumentFindForm = true;
        this.findDmDocumentQuery = false;
        this.findDmDocumentQueryResult = true;
        this.dmDocumentListGridData = [];

        if (this.findForm.partNumber) {
            this.dataService.addMRUEntry("partNumberMRU", this.findForm.partNumber);
        }
        if (this.findForm.dmsn) {
            this.dataService.addMRUEntry('dmNumberMRU', this.findForm.dmsn);
        }

        if (this.findForm.dateCreatedFrom && !this.findForm.dateCreatedTo) {
            this.findForm.dateCreatedTo = this.findForm.dateCreatedFrom;
        }
        if (this.findForm.datePeriodicReviewFrom && !this.findForm.datePeriodicReviewTo) {
            this.findForm.datePeriodicReviewTo = this.findForm.datePeriodicReviewFrom;
        }
        if (this.findForm.dateReleasedFrom && !this.findForm.dateReleasedTo) {
            this.findForm.dateReleasedTo = this.findForm.dateReleasedFrom;
        }

        let params = {
            "businessUnit":           this.dataService.getUser().getUserData().businessUnit,
            "loginId":                this.dataService.getUser().getUserData().loginId,
            "dmsn":                   this.findForm.dmsn ? this.findForm.dmsn : null,
            "title":                  this.findForm.title ? this.findForm.title : null,
            "dmType":                 this.findForm.dmType ? this.findForm.dmType : null,
            "dmCategoryCode":         this.findForm.dmCategoryCode ? this.findForm.dmCategoryCode : null,
            "referenceDocument":      this.findForm.referenceDocument ? this.findForm.referenceDocument : null,
            "factoryCode":            this.findForm.factoryCode ? this.findForm.factoryCode : null,
            "locationCode":           this.findForm.locationCode ? this.findForm.locationCode : null,
            "keyword":                this.findForm.keyword ? this.findForm.keyword : null,
            "findFillInTemplates":    this.findFillInTemplates,
            "identifier":             this.findForm.identifier ? this.findForm.identifier : null,
            "departmentNumber":       this.findForm.departmentNumber ? this.findForm.departmentNumber : null,
            "programCode":            this.findForm.programCode ? this.findForm.programCode : null,
            "customer":               this.findForm.customer ? this.findForm.customer : null,
            "partNumber":             this.findForm.partNumber ? this.findForm.partNumber : null,
            "assignedTo":             this.findForm.assignedTo ? this.findForm.assignedTo : null,
            "owner":                  this.findForm.owner ? this.findForm.owner : null,
            "author":                 this.findForm.author ? this.findForm.author : null,
            "contract":               this.findForm.contract ? this.findForm.contract : null,
            "project":                this.findForm.project ? this.findForm.project : null,
            "priorityRating":         this.findForm.priorityRating ? this.findForm.priorityRating : null,
            "dateCreatedFrom":        this.findForm.dateCreatedFrom ? this.dateToFrmtDate(this.findForm.dateCreatedFrom) : null,
            "dateCreatedTo":          this.findForm.dateCreatedTo ? this.dateToFrmtDate(this.findForm.dateCreatedTo) : null,
            "datePeriodicReviewFrom": this.findForm.datePeriodicReviewFrom ? this.dateToFrmtDate(this.findForm.datePeriodicReviewFrom) : null,
            "datePeriodicReviewTo":   this.findForm.datePeriodicReviewTo ? this.dateToFrmtDate(this.findForm.datePeriodicReviewTo) : null,
            "dateReleasedFrom":       this.findForm.dateReleasedFrom ? this.dateToFrmtDate(this.findForm.dateReleasedFrom) : null,
            "dateReleasedTo":         this.findForm.dateReleasedTo ? this.dateToFrmtDate(this.findForm.dateReleasedTo) : null,
            "useCase":                this.additionalInfo.useCase
        };

        this.dataService.findDmDocumentList( params ).then( data => {
            if ( data.data.message ) {
                parentScope.warningMessage = data.data.message;
                this.isOKDisabled = true;
                this.showDmDocumentFindForm = false;
                this.findDmDocumentQuery = true;
                this.findDmDocumentQueryResult = false;
            } else {
                this.dmDocumentListGridData = data.data.dmDocumentList;
                console.log(`DM template list: ${JSON.stringify(this.dmDocumentListGridData)}`);
                if ( !this.dmDocumentListGridData || !( this.dmDocumentListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                }
            }
        } );
    }

    getDmDocumentListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getDmDocumentListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.dmDocumentListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.dmDocumentRowData = e.component.getSelectedRowsData( 0 )[0];
                this.isOKDisabled = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );

            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.dmDocumentRowData = e.data;
                this.isOKDisabled = false;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickDmDocumentOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getDmDocumentListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmsn',
                "caption":   lang.DM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'docTitle',
                "caption":   lang.TITLE
            },
            {
                "alignment": 'center',
                "dataField": 'documentIdentifier',
                "caption":   lang.IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'releasedFileName',
                "caption":   lang.DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'parentDocument',
                "caption":   lang.PARENT_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'documentRevision',
                "caption":   lang.DOCUMENT_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   lang.DM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'dmCategory',
                "caption":   lang.DM_CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dmReferenceDoc',
                "caption":   lang.REFERENCE_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'whoResp',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'docAuthor',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'owner',
                "caption":   lang.OWNER
            },
            {
                "alignment": 'center',
                "dataField": 'deptNumber',
                "caption":   lang.DEPARTMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dmStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'docSuperseded',
                "caption":   lang.DOC_SUPERESED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'docReviewDate',
                "caption":   lang.DOC_REVIEW_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCreate',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'dateReleased',
                "caption":   lang.DATE_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'documentStoredAs',
                "caption":   lang.DOCUMENT_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            }
        ];
        return columns;
    }

    clickDmDocumentOkFunction () {
        $log.info( "clickDmDocumentOkFunction" );
        let dataGrid = getGridInstance( this.dmDocumentListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        angular.element('#dmDocumentFindFormModal').modal('hide');
        this.findDmDocumentQuery = true;
        this.findDmDocumentQueryResult = false;
        if ( selectedRows && selectedRows.length > 0 ) {
            parentScope.selectDmDocumentFind( selectedRows[0] );
        }
    }

    dmDocumentGridClickCancel () {
        angular.element('#dmDocumentFindFormModal').modal('hide');
        this.findDmDocumentQuery = true;
        this.findDmDocumentQueryResult = false;
        // angular.element( '#DmDocumentFind' ).modal( 'hide' );
        this.clearFields();
        parentScope.dmDocumentFindClickCancel();
    }

    openProjectFindForm() {
        this.findFormLoaded.projectFindForm = true;
        this.timeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        if (selectedRow && selectedRow[0].project) {
            this.findForm.project = selectedRow[0].project;
            this.findForm.contract = selectedRow[0].contract;
            this.findForm.priorityRating = selectedRow[0].priorityRating;
        }
    }

    openContractFindForm() {
        this.findFormLoaded.contractFindForm = true;
        this.timeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        if (selectedRow && selectedRow[0].contract) {
            this.findForm.contract = selectedRow[0].contract;
        }
    }

    openFactoryFindForm() {
        this.findFormLoaded.factoryFindForm = true;
        this.timeout(() => {
            angular.element('#factoryQuery').modal('show');
            openFactoryFindForm(this);
        }, 0);
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element('#factoryQuery').modal('hide');
        if (selectedRow && selectedRow[0].factoryCode) {
            this.findForm.factoryCode = selectedRow[0].factoryCode;
        }
    }

    openLocationFindForm() {
        this.findFormLoaded.locationFindForm = true;
        this.timeout(() => {
            angular.element('#locationQuery').modal('show');
            openLocationFindForm(this);
        }, 0);
    }

    locationFindFormGridClickOK(selectedRow) {
        angular.element('#locationQuery').modal('hide');
        if (selectedRow && selectedRow[0].locateCode) {
            this.findForm.locationCode = selectedRow[0].locateCode;
        }
    }

    openProgramFindForm() {
        this.findFormLoaded.programFindForm = true;
        this.timeout(() => {
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this);
        }, 0);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element('#programQuery').modal('hide');
        if (selectedRow && selectedRow[0].programCode) {
            this.findForm.programCode = selectedRow[0].programCode;
        }
    }

    openCustomerFindForm() {
        this.findFormLoaded.customerFindForm = true;
        this.timeout(() => {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        if (selectedRow && selectedRow[0].customer) {
            this.findForm.customer = selectedRow[0].customer;
        }
    }

    openPartNumberFindForm () {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm( this, true );
        }, 0);
    }

    partNumberFindFormGridClickOK (selectedRow) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].partNumber) {
            this.findForm.partNumber = selectedRow[0].partNumber;
        }
    }

    openDepartmentFindForm() {
        this.findFormLoaded.departmentFindForm = true;
        this.timeout(() => {
            angular.element( '#departmentQuery' ).modal( 'show' );
            openDepartmentFindForm( this );
        }, 0);
    }

    departmentFindFormGridClickOK (selectedRow) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].deptNumber) {
            this.findForm.departmentNumber = selectedRow[0].deptNumber;
        }
    }

    openAssignedToFindForm() {
        this.findFormLoaded.loginIdFindForm = true;
        this.timeout(() => {
            this.loginIdFind = "assignedTo";
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this, false);
        }, 0);
    }

    openOwnerFindForm() {
        this.findFormLoaded.loginIdFindForm = true;
        this.timeout(() => {
            this.loginIdFind = "owner";
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this, false);
        }, 0);
    }

    openAuthorFindForm() {
        this.findFormLoaded.loginIdFindForm = true;
        this.timeout(() => {
            this.loginIdFind = "author";
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this, false);
        }, 0);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.loginIdFind == "assignedTo") {
            this.findForm.assignedTo = data[0].loginId;
        } else {
            if (this.loginIdFind == "owner") {
                this.findForm.owner = data[0].loginId;
            } else {
                this.findForm.author = data[0].loginId;
            }
        }
    }

    clearFields () {
        $log.info( "clearFields" );
        this.findForm = {};
        this.dmDocumentRowData = {};
    }

    goToTab (tab) {
        this.findDmDocumentQuery = false;
        this.findDmDocumentQueryResult = false;
        this[tab] = true;
    }
}

export function openDmDocumentFindForm ( pageScope, findFillInTemplates, additionalInfo = {}) {
    angular.element('#dmDocumentFindFormModal').modal('show');
    dmTemp.findDmDocumentQuery = true;
    dmTemp.findDmDocumentQueryResult = false;
    dmTemp.findFillInTemplates = findFillInTemplates;
    dmTemp.additionalInfo = additionalInfo;
    $log.info( "openDmDocumentFindForm" );
    parentScope = pageScope;
    dmTemp.setup();

    // ffo.lang = parentScope.vari[0];
    // ffo.setup();
    // ffo.appliesTo = applyModules;
    // angular.element( '#DmDocumentFind' ).modal( 'show' );
    // angular.element( '#ffoQueryTab' ).trigger( 'click' );
}

export default DmDocumentFindFormController;
