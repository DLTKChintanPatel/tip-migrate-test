'use strict';
import $log from 'hlog';
import DocumentManagementController from '../../documentManagement.controller'
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openDepartmentFindForm } from '../../../../common/departmentFindForm/departmentFindForm.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openZoomMemoForm } from '../../../../common/zoomMemoForm/zoomMemoForm.controller';
import { openDMCategoryFindForm } from '../../../../common/dmCategoryFindForm/dmCategoryFindForm.controller';
import { openProductGroupFindForm } from '../../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';

class DmParentDocumentController extends DocumentManagementController {
    constructor(dmParentDocumentService, dataService, documentManagementdomain, $state, $stateParams, $q, $scope, $location, $timeout) {
        super('dmParentDocument', dataService, documentManagementdomain, dmParentDocumentService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.dmParentDocumentService = dmParentDocumentService;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.domain = documentManagementdomain;
        this.dataService = dataService;
        this.service = dmParentDocumentService;
        this.parentScope = $scope.$parent.$parent.vm;
        // this.standardDispoGridContainer = 'standardDispoGridContainer';
        // this.serialAssignGridContainer = 'serialAssignGridContainer';
        // this.traceGridContainer = 'traceGridContainer';
        // this.assignGridContainer = 'assignGridContainer';
        this.initMiscProperties();
        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("dmParentDocument tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.activate();
        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            // self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        });

        // if( self.vari ) {
        //     self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        // }


    }
    activate() {
        super.activate();
        this.initAttachmentBars();
        // this.initUISortingOptions();
        //this.loadNCClosureData();
        //this.checkIfTaskPlanExist();
        this.userData = this.dataService.getUser().getUserData();
        // if(this.domain.getDmPwadmin()){
        //     this.dmPwadmin = this.domain.getDmPwadmin();
        // }
        // else{
        //     this.getPwadmin();
        // }
    }

    initMiscProperties() {
        this.dataObject = {};
        this.userData = {};
    }


    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsNCDrawer = {
            "connectWith": '#NCClosureId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#NCClosureId .tipitem',
            'ui-floating': true,
            "helper": 'clone'
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#NCClosureId .tipitem',
            'ui-floating': true,
            "helper": 'clone'
        };

        if (this.userData.isWebAdmin == false) {
            this.sortableOptionsNCDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars() {
        this.clsAttachSettings = {
            "isViewOnly": false,
            "moduleType": "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.standardClosureAttachSettings = {
            "isViewOnly": true,
            "moduleType": "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.setupAttachBars(this.clsAttachSettings);
        this.setupAttachBars(this.standardClosureAttachSettings);
    }


    insertPartNumber() {
        // angular.element( '#partNumberQuery' ).modal( 'show' );
        // openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK(selectedRow) {
        // angular.element( '#partNumberQuery' ).modal( 'hide' );
        // this.dataObject.partNumber = selectedRow[0].partNumber;
    }

    openCustomerFindForm() {
        // angular.element( '#customerQuery' ).modal( 'show' );
        // openCustomerFindForm( this );
    }

    customerFindFormGridClickOK(selectedRow) {
        // angular.element( '#customerQuery' ).modal( 'hide' );
        // // this.dataObject.customer = selectedRow[0].customer;
    }

    openCaSupplierFindForm() {
        // angular.element( '#supplierQuery' ).modal( 'show' );
        // openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK(supplierRowData) {
        //To differentiate incase of mutiple supplier fields, set a flag and then assign the value
        // this.dataObject.supplier = supplierRowData.supplierNumber;
    }

    openProjectFindForm() {
        let findFormParams = {};
        // findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;
        // findFormParams.programCode = this.dataObject.programCode;

        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this, findFormParams);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        this.domain.documentBean.project = selectedRow[0].project;
        this.domain.documentBean.contract = selectedRow[0].contract;
        this.domain.documentBean.priorityRating = selectedRow[0].priorityRating;
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        this.domain.documentBean.contract = selectedRow[0].contract;
    }

    openProgramFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "";
        findFormParams.useContractToProgram = 'F'; // Need to discuss for this param //this.ncType.useContractToProgram;
        findFormParams.contract = this.domain.documentBean.contract;
        findFormParams.useProjectToProgram = 'F'; // Need to discuss for this param //this.ncType.useProjectToProgram;
        findFormParams.project = this.domain.documentBean.project;

        angular.element('#programQuery').modal('show');
        openProgramFindForm(this, findFormParams);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.domain.documentBean.programCode = selectedRow[0].programCode;
        this.dataModified();
    }

    openLocationForm() {
        // angular.element( '#locationQuery' ).modal( 'show' );
        // openLocationFindForm( this, null ); // Need to discuss for this param//enums.MODULE_NAME_NC
    }

    locationFindFormGridClickOK(selectedRow) {
        // this.dataObject.locationCode = selectedRow[0].locateCode;
        // angular.element( '#locationQuery' ).modal( 'hide' );
    }

    openFactoryFindForm() {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this, "" ); // Need to discuss for this param //"DM"
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.domain.documentBean.factoryCode = selectedRow[0].factoryCode;
    }

    openDepartmentFindForm() {
        angular.element( '#departmentQuery' ).modal( 'show' );
        openDepartmentFindForm( this );
    }

    departmentFindFormGridClickOK(selectedRow) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        this.domain.documentBean.deptNumber = selectedRow[0].deptNumber;
    }

    openAuthorFindForm() {
        // this.idSwitch = 'author';
        // openLoginIdFindForm(this);
        // angular.element('#loginIdQuery').modal('show');
    }

    openOwnerFindForm() {
        // this.idSwitch = 'owner';
        // openLoginIdFindForm(this);
        // angular.element('#loginIdQuery').modal('show');
    }

    openProductSubgroup() {

    }

    openProductgroup() {

    }

    openDmCategory() {
        angular.element('#dmCategoryQuery').modal('show');
        openDMCategoryFindForm(this);
    }

    dmCategoryFindFormGridClickOK(selectedRows) {
        this.domain.documentBean.dmCategory = selectedRows[0].dmCategory;
        angular.element('#dmCategoryQuery').modal('hide');
    }

    // getSerialAssignGridConfig () {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.dmParentDocumentService.getSerialAssignGridColumns( this.vari[0] );
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = ( e ) => {
    //         $log.info( 'onContentReady', e );
    //         superOnContentReady(e); 
    //         e.component.selectRowsByIndexes( 0 );
    //     };
    //     gridConfig.paging = {
    //         "pageSize": 10
    //     };
    //     gridConfig.onSelectionChanged = ( e ) => {
    //         $log.info( 'onSelectionChanged', e );
    //         // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
    //         //     this.getStandardTextMemo(e.selectedRowsData[0]);
    //         // }
    //     };
    //     gridConfig.export = {
    //         "enabled": false
    //     };
    //     return gridConfig;
    // }
    // loadSerialAssignGridWithData () {
    //     this.serialAssignGridConfig = this.getSerialAssignGridConfig();
    //     this.serialAssignGridData = [];
    // }
    // loginIdFindFormGridClickOK(rowData) {
    //     angular.element('#loginIdQuery').modal('hide');
    //     switch ( this.idSwitch ) {
    //         case 'author':
    //             this.dataObject.author = rowData[0].loginId;
    //             break;
    //         case 'owner':
    //             this.dataObject.owner = rowData[0].loginId;
    //             break;
    //         default:
    //     }
    // }

    getPwadmin() {
        let params = {
            "loginId": this.userData.loginId,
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

    saveData() {
        this.useHistory = true;
        // this.saveData();
        let params = angular.copy(this.domain.documentBean);
        this.dataService.saveOrUpdateDmDocument(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.message
                angular.element("#warningMess").modal("show");
            } else {
                this.domain.dmType = data.data.dmTypeHistList ? data.data.dmTypeHistList[0] : [];
                this.domain.dmType.revision = this.domain.dmType.revision+1;
                delete this.domain.dmType.dmTypeHistPk;
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
            }
        });
    }

    // openZoomMemoForm ( element ) {
    //     this.zoomElement = element;
    //     angular.element( "#zoomMemo" ).modal( "show" );
    //     openZoomMemoForm( this );
    // }

}
export default DmParentDocumentController;
