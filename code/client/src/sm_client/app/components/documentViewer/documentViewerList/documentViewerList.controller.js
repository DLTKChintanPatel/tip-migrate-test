// LINT_TAG 36447D5C0358A3B0987F0FC342FD3938098C15A4CA6592704E93F9947B47EBCD
'use strict';
import $log from 'hlog';
import DocumentViewerController from '../documentViewer.controller';
import GridController from '../../grid/grid.controller';
import TreeListController from '../../treeList/treeList.controller';
import NodeViewController from '../../nodeView/nodeView.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

class DocumentViewerListController extends DocumentViewerController {
    constructor(documentViewerListService, dataService, $state, documentviewerdomain, $stateParams, $q, $scope, $location, $timeout, restService, $http) {
        super('documentViewerList', dataService, documentviewerdomain, documentViewerListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.state = $state;
        this.location =  $location;
        this.restService = restService;
        this.fromState = $stateParams.fromState;
        this.domain = documentviewerdomain;
        this.documentViewerListService = documentViewerListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gridContainer = this.enums.DV_LIST_GRID_CONTAINER;
        this.dmViewerListGenericName = this.enums.DV_LIST_GENERIC_NAME;
        this.dmViewerListgridCanEdit = false;
        // this.gridContainer = 'dmViewerListGridContainer';
        this.rowClickCount = 0;
        var self = this;
        this.$http = $http;
        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }

        //dynamic setting of column width
        this.chartWidth = "col-md-12";
        this.pageWidth = "hide";
        this.showChartView = "true";
        this.treeView = true;

        if ( this.vari ) {
            this.dmViewerListGridConfig = this.getListGridConfig( this.vari[0] );
            self.domain.dmViewerListGridData = this.domain.dmViewerListGridData;
            if (this.domain.dmViewerListGridData) {
                this.DMListRowSelectedData = this.domain.dmViewerListGridData[0];
            }
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.dmViewerListGridConfig = self.getListGridConfig( self.vari[0] );
                self.domain.dmViewerListGridData = this.domain.dmViewerListGridData;
                if (this.domain.dmViewerListGridData) {
                    this.DMListRowSelectedData = this.domain.dmViewerListGridData[0];
                }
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
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                if (this.domain.dmViewerListGridData && this.domain.dmViewerListGridData.length > 0) {
                    this.parentDmNumber = this.domain.dmViewerListGridData[0].dmsn;
                }
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.DMListRowSelectedData = e.data;
                var dmsn = e.data.dmsn;
                this.rowClickCount = this.rowClickCount + 1;
                this.parentDmNumber = dmsn;
                if (dmsn === undefined) {
                    e.cancel = true;
                    return;
                }
                if (this.rowClickCount > 1 && this.temp_dmsn == dmsn) {
                    this.validationBeforeDownload(e);
                    this.rowClickCount = 0;
                } else {
                    this.temp_dmsn = dmsn;
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.gridContainer, self.dmViewerListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.gridContainer, self.dmViewerListGenericName, self.dmViewerListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    validationBeforeDownload(e) {
        let lang = this.vari[0];
        let params = {
            "businessUnit": e.data.businessUnit,
            "dmType":       e.data.dmTypeCode
        };
        this.documentViewerListService.getDmType(params).then(dmTypeRtn => {
            $log.info( 'DMType Received: ', dmTypeRtn.data );
            let data = dmTypeRtn.data;
            if ( data.message ) {
                if ( lang[data.message] ) {
                    this.warningMessage = lang[data.message];
                } else {
                    this.warningMessage = data.message;
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                let dmType = data.dmType;
                let dmDocumentDownloadRequestDTO = {
                    "dmsn":         e.data.dmsn,
                    "docRev":       e.data.docRev,
                    "fileName":     e.data.filename,
                    "businessUnit": e.data.businessUnit
                };
                this.dmDocumentDownloadRequestDTO = dmDocumentDownloadRequestDTO;
                let currDate = new Date();
                if ((e.data.docSuperseded == "T") && (dmType.alwViewSupersededDoc == "M")) {
                    this.warningMessage = this.vari[0].DM_SUPERSED_DOCUMENT_DOWNLOAD_YES_NO;
                    angular.element('#downloadWarningMessYesNo').modal('show');
                } else if ((e.data.docSuperseded == "T") && (dmType.alwViewSupersededDoc == "P")) {
                    this.warningMessage =  this.vari[0].DM_SUPERSED_DOCUMENT_DOWNLOAD_OK;
                    angular.element('#warningMess').modal('show');
                } else if ((e.data.dmStatus == "OBS") && (dmType.alwViewObsDoc == "M")) {
                    this.warningMessage = this.vari[0].DM_OBS_DOCUMENT_DOWNLOAD_YES_NO;
                    angular.element('#downloadWarningMessYesNo').modal('show');
                } else if ((e.data.dmStatus == "OBS") && (dmType.alwViewObsDoc == "P")) {
                    this.warningMessage =  this.vari[0].DM_OBS_DOCUMENT_DOWNLOAD_OK;
                    angular.element('#warningMess').modal('show');
                } else if ((e.data.docReviewDate < this.dateToFrmtDate( currDate )) && (dmType.alwViewExpReviewDateDoc == "M")) {
                    this.warningMessage = this.vari[0].DM_PERIODIC_DOCUMENT_DOWNLOAD_YES_NO;
                    angular.element('#downloadWarningMessYesNo').modal('show');
                } else if ((e.data.docReviewDate < this.dateToFrmtDate( currDate )) && (dmType.alwViewExpReviewDateDoc == "P")) {
                    this.warningMessage =  this.vari[0].DM_PERIODIC_DOCUMENT_DOWNLOAD_OK;
                    angular.element('#warningMess').modal('show');
                } else if ((e.data.dmStatus == "REL")) {
                    let rptHeader = dmType.rptHeader;
                    this.showDocument(dmDocumentDownloadRequestDTO, rptHeader);
                } else if ((e.data.docSuperseded == "T") || (e.data.dmStatus == "OBS")) {
                    this.modalContinue();
                }
            }
        });
    }

    showDocument(data, rptHeader) {
        if (!rptHeader) {
            this.downloadFile(data);
        } else {
            let self = this;
            let params = {
                "dmsn":         data.dmsn,
                "pageHeader":   rptHeader,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.dmPrintReportHeader(params)
                .then(result => {
                    var contentDispositionHeader = result.headers('Content-Disposition');
                    var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                    var file = new Blob([ result.data ], { "type": 'octet/stream' });
                    let dllink = document.createElement('a');
                    dllink.href = window.URL.createObjectURL(file);
                    dllink.setAttribute("download", fileName);
                    document.body.appendChild(dllink);
                    dllink.click();
                    document.body.removeChild(dllink);
                    this.downloadFile(data);
                });
        }
    }

    // downloadFile(data) {

    //     this.API_BASE_URL = this.restService.getUrl();
    //     var url = this.API_BASE_URL + 'downloadDMDocument';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     var hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "dmsn");
    //     hiddenField.setAttribute("value", data.dmsn);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "docRev");
    //     hiddenField.setAttribute("value", data.docRev);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "fileName");
    //     hiddenField.setAttribute("value", data.fileName);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "businessUnit");
    //     hiddenField.setAttribute("value", data.businessUnit);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "_csrf");
    //     hiddenField.setAttribute("value", this.xsrf);
    //     form.appendChild(hiddenField);

    //     document.body.appendChild(form);
    //     form.submit();
    //     document.body.removeChild(form);
    //     return form.data;
    // }

    downloadFile(data) {
        let self = this;
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'downloadDMDocument';
        let downloadFileParams = {};
        downloadFileParams.dmsn = data.dmsn;
        downloadFileParams.docRev = data.docRev;
        downloadFileParams.fileName = data.fileName;
        downloadFileParams.businessUnit = data.businessUnit;
        downloadFileParams.useDmDocument = true;
        downloadFileParams._csrf = this.xsrf;
        this.dataService.updateRequests(false); //Show load panel
        return this.$http({
            "method":  'POST',
            "url":     url,
            "data":    'dmsn=' + data.dmsn + '&docRev=' + data.docRev + '&fileName=' + data.fileName + '&businessUnit=' + data.businessUnit + '&useDmDocument=' + true + '&_csrf=' + data._csrf,
            "headers": {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                'Accept':       'text/html, */*'
            },
            "responseType": 'arraybuffer'
        }).then(function (resp, status) {
            self.dataService.updateReponses(false); //Hide load panel
            let respData = resp.data;
            console.log('success');
            let headers = new Headers();

            var filename = headers['x-filename'];
            var contentType = headers['content-type'];

            var linkElement = document.createElement('a');
            try {
                var blob = new Blob([ respData ], { "type": contentType });
                var downloadUrl = window.URL.createObjectURL(blob);

                linkElement.setAttribute('href', downloadUrl);
                linkElement.setAttribute("download", data.fileName);

                var clickEvent = new MouseEvent("click", {
                    "view":       window,
                    "bubbles":    true,
                    "cancelable": false
                });
                linkElement.dispatchEvent(clickEvent);
            } catch (ex) {
                console.log(ex);
            }
            return true;
        },
        function (response) {
            self.dataService.updateReponses(false);
            console.log('error');
            return false;
        });
    }

    modalContinue() {
        this.showDocument(this.dmDocumentDownloadRequestDTO);
    }

    viewDocFamily() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         this.DMListRowSelectedData.dmsn
        };

        this.documentViewerListService.getDMFamilyViewerList(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.dmTreeGridList = data.documentFamilyTreeView;
                    this.dmNodeView = data.documentFamilyNodeView;
                    this.treeListOptions = this.getTreeListGridConfig();
                    let nodeView = new NodeViewController();
                    nodeView.nodeViewConfig(this.dmNodeView, this.state, true, this);

                    angular.element('#viewDocumentFamily').modal('show');
                }
            });
    }

    getTreeListGridConfig() {
        let gridConfig = new TreeListController().getGridDefaultConfig();
        gridConfig['columns'] = this.documentViewerListService.getIndentureGridColumns(this.vari[0]);
        gridConfig['height'] = 550;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['keyExpr'] = "keyId";
        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.traceableIndenturedListsData(e.selectedRowsData[0]);
            this.traceableconfigurationdomain.manageIndenturedSelectedRow = e.selectedRowsData[0];
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };

        return gridConfig;
    }

    traceableIndenturedListsData(data) {
        let params = [];
        if (data.ulsn) {
            params = {
                "ulsn":         data.ulsn,
                "businessUnit": this.userData.businessUnit
            };
        } else {
            params = {
                "llPartNumber":   data.llPartNumber,
                "llSerialNumber": data.llSerialNumber,
                "lotCode":        data.lotCode,
                "heatCode":       data.heatCode,
                "dateCode":       data.dateCode,
                "businessUnit":   data.businessUnit,
            };
        }

        this.tcManageIndentureService.getTraceableIndenturedLists(params)
            .then(result => {
                if (result.message) {
                    this.warningMessage = result.message;
                    angular.element('#warningMessageTcDetail').modal('show');
                } else {
                    this.traceableconfigurationdomain.manageIndenturedListsData = result;
                    this.scope.$broadcast('tcManageIndentureRowChange');
                }
            });
    }

    printReportHeader() {
        let dataGrid = getGridInstance(this.gridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows && selectedRows.length > 0) {
            let e = {};
            e.data = selectedRows[0];
            this.validationBeforeDownload(e);
        }
    }
}

export default DocumentViewerListController;
