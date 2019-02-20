'use strict';
import $log from 'hlog';
import documentManagementController from '../documentManagement.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring  } from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';

class dmProcessController extends documentManagementController {
    constructor(dmProcessService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super('dmProcess', dataService, documentManagementdomain, dmProcessService, $state, $stateParams, $q, $scope, $compile, $timeout, $location);
        this.dmProcessService = dmProcessService;
        this.domain = documentManagementdomain;
        this.dataService = dataService;
        this.$compile = $compile;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.name = name;
        this.yesAction = () => { angular.element('#warnignMessYesNoNc').modal('hide'); };
        this.noAction = () => { angular.element('#warnignMessYesNoNc').modal('hide'); };
        this.okAction = () => { angular.element('#warningMessDm').modal('hide'); };
        this.focusId = null;
        this.departmentListGridContainer = 'departmentListGridContainer'
        // for getting dmType
        this.departmentListGridConfig = this.getDepartmentListGridConfig();
        this.departmentListGridData = [];
        this.findDmTypeCodes();

        let self = this;

    }

    warningClickOk () {
        let okAction = this.okAction;
        this.okAction = () => { angular.element('#warningMessDm').modal('hide'); };
        okAction();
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
                angular.element('#warningMessDm').modal('show');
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
        let params = angular.copy(this.domain.dmData.dmRecord);
        params.dmStatus = 'OBS';
            this.dataService.saveOrUpdateDmDocument(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.message
                    angular.element("#warningMess").modal("show");
                } else if(data.data.dmDocument) {
                    this.domain.dmData.dmRecord = data.data.dmDocument;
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
        this.domain.dmData.dmRecord = {};
        angular.element( '#DmTypeSelect' ).modal( 'hide' );
        let dataGrid = getGridInstance(this.departmentListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        this.domain.dmTypeInDM = selectedRows[0];
        this.createDocumentRevision = "";
        this.createDmRevision = "";
        angular.element( '#DmRevisionSelect' ).modal( 'show' );
    }

    revisionOk() {
        if(this.validateRevision()){
            angular.element( '#DmRevisionSelect' ).modal( 'hide' );
            this.userData = this.dataService.getUser().getUserData();
            this.domain.dmData.dmRecord = {};
            //this.domain.setDefaults(this.userData, this.domain.dmTypeInDM);
            angular.element( '#DmattachmentSelect' ).modal( 'show' );
        } else {
            this.warningMessage = this.vari[0].DM_REVISION_NOT_FORMATTED_CORRECTLY;
            angular.element('#warningMessDm').modal('show');
        }     
    }

    validateRevision(){
        var validRevision = false;
        var fst = this.createDmRevision.slice(0,1);
        if(!isNaN(fst)){
            if (this.createDmRevision.match(/[a-z]/i)) {
                validRevision = true;
            } 
        } else {
            validRevision = false
        }


        return validRevision;
    }

    cancelClick() {
        angular.element( '#DmattachmentSelect' ).modal( 'hide' );
    }

    allowCreate(){
        let pwAdmin = this.domain.getPwadmin();
        let disable = true
        if( pwAdmin ) {
            if(pwAdmin.allowDocumentCreation === "T" && this.userData.menuAccessMap.DMfrmDmProcess646.accessType === "E"){
                disable = false;
            }
        }
        return disable;
    }
   
}

export default dmProcessController;