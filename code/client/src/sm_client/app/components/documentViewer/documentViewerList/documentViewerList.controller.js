'use strict';
import $log from 'hlog';
import DocumentViewerController from '../documentViewer.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

class DocumentViewerListController extends DocumentViewerController {
    constructor(documentViewerListService, dataService, $state, documentviewerdomain, $stateParams, $q, $scope, $location, $timeout, restService) {
        super('documentViewerList', dataService, documentviewerdomain,documentViewerListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.restService = restService;
        this.fromState = $stateParams.fromState;
        this.domain = documentviewerdomain;
        this.documentViewerListService = documentViewerListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gridContainer = this.enums.DV_LIST_GRID_CONTAINER;
        this.dmViewerListgridCanEdit = false;
        var self = this;

        if ( this.vari ) {
            this.dmViewerListGridConfig = this.getListGridConfig( this.vari[0] );
            self.domain.dmViewerListGridData = this.domain.dmViewerListGridData;
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.dmViewerListGridConfig = self.getListGridConfig( self.vari[0] );
                self.domain.dmViewerListGridData = this.domain.dmViewerListGridData;
            } );
        }

        $scope.$on( 'tip:logout', () => {
            $log.info("documentViewerList tip:logout");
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

    }

    getListGridConfig ( lang ) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.documentViewerListService.getDmViewerListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );

            var dmsn = e.data.dmsn;
            if (dmsn===undefined){
                e.cancel = true;
                return;                                
            }
            this.validationBeforeDownload(e);  
        };
        return gridConfig;
    }

    validationBeforeDownload(e){
        let lang = this.vari[0];
        let params= {
            businessUnit:  e.data.businessUnit,
            typeRev: e.data.revision,
            dmType: e.data.dmTypeCode
        };
        this.documentViewerListService.getDmType(params).then(dmTypeRtn => {
            $log.info( 'DMType Received: ', dmTypeRtn.data );
            let data = dmTypeRtn.data;
            if ( data.message ) {
                if ( lang[data.message] ) {
                    self.warningMessage = lang[data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                let dmType = data.dmType;
                let dmDocumentDownloadRequestDTO = {
                    dmsn: e.data.dmsn,
                    docRev: e.data.docRev,
                    fileName: e.data.filename,
                    businessUnit:  e.data.businessUnit
                };
                this.dmDocumentDownloadRequestDTO = dmDocumentDownloadRequestDTO;
                let currDate = new Date();
               if((e.data.docSuperseded == "T") && (dmType.alwViewSupersededDoc == "M")){
                    this.warningMessage = this.vari[0].DM_SUPERSED_DOCUMENT_DOWNLOAD_YES_NO;
                    angular.element('#downloadWarningMessYesNo').modal('show');
                }else if((e.data.docSuperseded == "T") && (dmType.alwViewSupersededDoc == "P")){
                    this.warningMessage =  this.vari[0].DM_SUPERSED_DOCUMENT_DOWNLOAD_OK;
                    angular.element('#warningMess').modal('show');
                }else if((e.data.dmStatus == "OBS") && (dmType.alwViewObsDoc == "M")){
                    this.warningMessage = this.vari[0].DM_OBS_DOCUMENT_DOWNLOAD_YES_NO;
                    angular.element('#downloadWarningMessYesNo').modal('show');
                }else if((e.data.dmStatus == "OBS") && (dmType.alwViewObsDoc == "P")){
                    this.warningMessage =  this.vari[0].DM_OBS_DOCUMENT_DOWNLOAD_OK;
                    angular.element('#warningMess').modal('show');
                }else if((e.data.docReviewDate < this.dateToFrmtDate( currDate )) && (dmType.alwViewExpReviewDateDoc == "M")){
                    this.warningMessage = this.vari[0].DM_PERIODIC_DOCUMENT_DOWNLOAD_YES_NO;
                    angular.element('#downloadWarningMessYesNo').modal('show');
                }else if((e.data.docReviewDate < this.dateToFrmtDate( currDate )) && (dmType.alwViewExpReviewDateDoc == "P")){
                    this.warningMessage =  this.vari[0].DM_PERIODIC_DOCUMENT_DOWNLOAD_OK;
                    angular.element('#warningMess').modal('show');
                }else if((e.data.dmStatus == "REL")){
                    this.showDocument(dmDocumentDownloadRequestDTO);
                }
        
            }
        });
        
    }
    showDocument(data) {
        this.downloadFile(data);
    }

    downloadFile(data) {

        this.API_BASE_URL = this.restService.getUrl();
        var url = this.API_BASE_URL + 'downloadDMDocument';
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        var hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "dmsn");
        hiddenField.setAttribute("value", data.dmsn);
        form.appendChild(hiddenField);

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "docRev");
        hiddenField.setAttribute("value", data.docRev);
        form.appendChild(hiddenField);

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "fileName");
        hiddenField.setAttribute("value", data.fileName);
        form.appendChild(hiddenField);

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "businessUnit");
        hiddenField.setAttribute("value", data.businessUnit);
        form.appendChild(hiddenField);

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "_csrf");
        hiddenField.setAttribute("value", this.xsrf);
        form.appendChild(hiddenField);

        document.body.appendChild(form);
        form.submit();
        document.body.removeChild(form);
        return form.data;
    };
    

    modalContinue(){
        this.showDocument(this.dmDocumentDownloadRequestDTO);
    }

    viewDocFamily(){
        angular.element('#viewDocumentFamily').modal('show');
    }
}

export default DocumentViewerListController;
