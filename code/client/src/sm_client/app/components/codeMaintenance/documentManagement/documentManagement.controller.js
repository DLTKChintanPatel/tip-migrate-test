// LINT_TAG 3C8D0D7DFDC3F63D2E2515B7595DD5C6B15C0C71287D3650B3F61144BDEAE22D
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring  } from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { runClockOn } from '../../common/sfeClock/sfeClock.controller';
import { hideFirstPane, showFirstPane } from '../../splitter/splitter'
import { openDataSegmentFindForm } from '../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import * as dx from 'DevExpress';

//class NonconformanceController extends ComponentController {
class documentManagementController extends ComponentController {
    constructor ( name, dataService, documentManagementdomain, documentManagementservice, $state, $stateParams, $q, $scope, $compile, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = documentManagementdomain;
        this.documentManagementservice = documentManagementservice;
        this.dataService = dataService;
        this.$compile = $compile;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.name = name;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.yesAction = () => { angular.element('#warnignMessYesNoNc').modal('hide'); };
        this.noAction = () => { angular.element('#warnignMessYesNoNc').modal('hide'); };
        this.okAction = () => { angular.element('#warningMessNc').modal('hide'); };
        this.focusId = null;
        this.departmentListGridContainer = 'departmentListGridContainer'
        // for getting dmType
        this.departmentListGridConfig = this.getDepartmentListGridConfig();
        this.departmentListGridData = [];
        this.findDmTypeCodes();
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        //this.domain.userHasEditAccess = this.getUserHasEditAccess( this );

        //this.setReassignButton();
        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        
    }

    findDmTypeCodes () {
        this.departmentListGridData = [];
        let params ={
            businessUnit: this.userData.businessUnit,
        }
        
        this.dataService.getDmTypeDocumentList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                // angular.element('#departmentQuery').modal('hide');
                angular.element('#warningMessNc').modal('show');
            }
            else{
                this.departmentListGridData = data.data.dmTypeList;
                this.isOKDisabled = (!this.departmentListGridData || (this.departmentListGridData.length == 0));
            }
        });
    }

    getDepartmentListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDepartmentListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            var dataGrid = getGridInstance(this.departmentListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.departmentRowData = e.component.getSelectedRowsData(0)[0];
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.departmentRowData = e.data;
        }
        return gridConfig;
    }

    getDepartmentListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'dmTypeCode',
                caption: lang.DEPARTMENT_CODE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    showDmObosolete() {
        let abc = 'test';
        let params = angular.copy(this.domain.documentBean);
        params.dmStatus = 'OBS';
            this.dataService.saveOrUpdateDmDocument(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.message
                    angular.element("#warningMess").modal("show");
                } else if(data.data.dmDocument) {
                    this.domain.documentBean = data.data.dmDocument;
                    this.dmDocumentToKeywordList = data.data.dmDocument.dmDocumentToKeywordList;
                    this.domain.createNewDisable = false;
                    this.domain.saveDataDisable = true;
                }
            });
    }

    openDmTypeListGrid() {
        angular.element( '#DmTypeSelect' ).modal( 'show' );
    }

    dmTypeSelectOkClick() {
        this.domain.documentBean = {};
        angular.element( '#DmTypeSelect' ).modal( 'hide' );
        let dataGrid = getGridInstance(this.departmentListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        this.domain.dmTypeInDM = selectedRows[0];
        angular.element( '#DmRevisionSelect' ).modal( 'show' );
    }

    revisionOk() {
        angular.element( '#DmRevisionSelect' ).modal( 'hide' );
        this.userData = this.dataService.getUser().getUserData();
        this.domain.documentBean = {};
        this.domain.setDefaults(this.userData, this.domain.dmTypeInDM);
        angular.element( '#DmattachmentSelect' ).modal( 'show' );
    }

    cancelClick() {
        angular.element( '#DmattachmentSelect' ).modal( 'hide' );
    }
}

export default documentManagementController;
