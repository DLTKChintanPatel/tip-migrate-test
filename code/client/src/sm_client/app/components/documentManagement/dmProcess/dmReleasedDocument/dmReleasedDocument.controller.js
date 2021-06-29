// LINT_TAG 23BCB71E5F6A188DD7821AA4F3DF392262D3C6F65BBA52D66B0A303B121A5A0F
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import TreeListController from '../../../treeList/treeList.controller';
import NodeViewController from '../../../nodeView/nodeView.controller';
import { getTreeListInstance } from '../../../treeList/treeList.controller';
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';

class DmReleasedDocumentController extends dmProcessController {
    constructor(dmReleasedDocumentService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, restService, messageDialogBoxService, $http, notificationService) {
        super('dmReleasedDocument', dmReleasedDocumentService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService);
        this.$scope = $scope;
        this.$compile = $compile;
        this.stateName = $state.current.name;
        this.state = $state;
        this.$http = $http;
        this.location = $location;
        this.restService = restService;
        this.fromState = $stateParams.fromState;
        this.domain = dmprocessdomain;
        this.dmReleasedDocumentService = dmReleasedDocumentService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gridContainer = this.enums.DV_RELDOC_LIST_GRID_CONTAINER;
        this.dmViewerListGenericName = this.enums.DV_RELDOC_LIST_GENERIC_NAME;
        this.dmViewerListgridCanEdit = false;
        this.treeViewListGridContainer = 'treeViewListGridContainer';
        this.rowClickCount = 0;
        this.disObsoleteBtn(true);
        this.domain.sName = $state.current.name;
        //dynamic setting of column width
        this.chartWidth = "col-md-12";
        this.pageWidth = "hide";
        this.showChartView = "true";
        this.treeView = true;
        this.releasedRow = {};
        this.viewDocFamily();
        this.downloadOnce =  true;

        this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && this.domain.lockedByOther ) {
                    this.setScreenViewOnly(true);
                    if (data.lockedBy != this.userData.loginId) {
                        let warningMessage = this.generateRecordLockInfoMessage(data);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.notificationService) {
                        this.notificationService.subscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
                    }
                }
            }
        });

        var self = this;
        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', () => {
            $log.info("dmReleasedDocument tip:logout");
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

        $scope.$on('SELECTED_ROW_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });
    }

    viewDocFamily() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         this.domain.dmData.dmRecord.dmsn
        };

        this.dmReleasedDocumentService.getDMFamilyViewerListAll(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.dmTreeGridList = data.documentFamilyTreeView;
                    // this.dmNodeView = data.documentFamilyNodeView;
                    this.treeListOptions = this.getTreeListGridConfig();
                    // let nodeView = new NodeViewController();
                    // nodeView.nodeViewConfig(this.dmNodeView, this.state);

                    //angular.element('#viewDocumentFamily').modal('show');
                }
            });
    }

    getTreeListGridConfig() {
        let self = this;
        let gridConfig = new TreeListController().getGridDefaultConfig();
        gridConfig['columns'] = this.dmReleasedDocumentService.getIndentureGridColumns(this.vari[0], this);
        gridConfig['height'] = 550;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results',
        };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['keyExpr'] = "keyId";
        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            //this.traceableIndenturedListsData(e.selectedRowsData[0]);
            //this.traceableconfigurationdomain.manageIndenturedSelectedRow = e.selectedRowsData[0]
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.releasedRow = e.data;
            }
        };
        gridConfig['onCellClick'] = (e) =>{
            $log.info('onCellClick', e);
            if (e && e.column && e.column.dataField == "parentId") {
                self.validationBeforeDownload(e);
            }
        };

        return gridConfig;
    }

    viewChanged() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         this.releasedRow.dmsn
        };
        this.dmReleasedDocumentService.getDMFamilyViewerList(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    // this.dmTreeGridList = data.documentFamilyTreeView;
                    this.dmNodeView = data.documentFamilyNodeView;
                    this.treeListOptions = this.getTreeListGridConfig();
                    let nodeView = new NodeViewController();
                    nodeView.nodeViewConfig(this.dmNodeView, this.state);
                }
            });
    }

    validationBeforeDownload(e) {
        if (e && e.data && e.data.dmsn && e.data.docRev &&  e.data.businessUnit && this.downloadOnce) {
            this.downloadOnce = false;
            let dmDocumentDownloadRequestDTO = {
                "dmsn":         e.data.dmsn,
                "docRev":       e.data.docRev,
                "fileName":     e.data.filename,
                "businessUnit": e.data.businessUnit
            };
            this.downloadFile(dmDocumentDownloadRequestDTO);
        }
    }

    downloadFile(data) {
        // let self = this;
        // this.API_BASE_URL = this.dataService.API_BASE_URL;
        // var url = this.API_BASE_URL + 'downloadDMDocument';
        let downloadFileParams = {};
        downloadFileParams.dmsn = data.dmsn;
        downloadFileParams.docRev = data.docRev;
        downloadFileParams.fileName = data.fileName;
        downloadFileParams.businessUnit = data.businessUnit;
        downloadFileParams.useDmDocument = true;
        downloadFileParams._csrf = this.xsrf;
        return downloadFileFromServer('POST', 'downloadDMDocument', downloadFileParams);
        // this.dataService.updateRequests(false); //Show load panel
        // return this.$http({
        //     "method":  'POST',
        //     "url":     url,
        //     "data":    'dmsn=' + data.dmsn + '&docRev=' + data.docRev + '&fileName=' + data.fileName + '&businessUnit=' + data.businessUnit + '&useDmDocument=' + true + '&_csrf=' + data._csrf,
        //     "headers": {
        //         'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        //         'Accept':       'text/html, */*'
        //     },
        //     "responseType": 'arraybuffer'
        // }).then(function (resp, status) {
        //     self.dataService.updateReponses(false); //Hide load panel
        //     let respData = resp.data;
        //     console.log('success');
        //     let headers = new Headers();

        //     var filename = headers['x-filename'];
        //     var contentType = headers['content-type'];

        //     var linkElement = document.createElement('a');
        //     try {
        //         var blob = new Blob([ respData ], { "type": contentType });
        //         var downloadUrl = window.URL.createObjectURL(blob);

        //         linkElement.setAttribute('href', downloadUrl);
        //         linkElement.setAttribute("download", data.fileName);

        //         var clickEvent = new MouseEvent("click", {
        //             "view":       window,
        //             "bubbles":    true,
        //             "cancelable": false
        //         });
        //         linkElement.dispatchEvent(clickEvent);
        //     } catch (ex) {
        //         console.log(ex);
        //     }
        //     self.downloadOnce = true;
        //     return true;
        // },
        // function (response) {
        //     self.downloadOnce = true;
        //     self.dataService.updateReponses(false);
        //     console.log('error');
        //     return false;
        // });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.$state.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("dmprocess") || super.getGoingToState().includes("dmprocess.dmlist")) {
                    this.unlockDocument();
                }
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default DmReleasedDocumentController;
