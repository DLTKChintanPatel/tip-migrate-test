// LINT_TAG A68B4B9BFAB77EACC16818AD1ECB9B188E0D677E51F8C4F91AA802332EBD06EF
'use strict';
import $log from 'hlog';
import 'angular-ui';
import SupplierMasterController from '../supplierMaster.controller';
import GridController, { gridDoubleClick } from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, gridGetRowIndexByKey, gridDeleteRow, getGridInstance, getToolBarConfig, initGridStateStoring, gridRefresh } from '../../grid/grid.controller';
import ComponentController from '../../components.controller';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import { openReceiverFindForm } from '../../common/receiverFindForm/receiverFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openDmDocumentFindForm } from '../../common/dmDocumentFindForm/dmDocumentFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';

class SmAssociatedDocumentsController extends SupplierMasterController {
    constructor ( smAssociatedDocumentsService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $compile, $location, restService, $http, messageDialogBoxService, $timeout) {
        super( 'smAssociatedDocuments', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location );

        this.location = $location;
        this.$compile = $compile;
        this.timeout = $timeout;
        this.restService = restService;
        this.fromState = $stateParams.fromState;
        this.stateName = $state.current.name;
        this.smAssociatedDocumentsService = smAssociatedDocumentsService;
        this.findFormLoaded = {};
        this.smAssociatedDocumentsGridContainer = 'smAssociatedDocumentsGridContainer';
        this.smDocumentsSubmittalGridContainer = 'smDocumentsSubmittalGridContainer';
        this.smAssociatedDocumentsGridConfig = this.getListGridConfig();
        this.smDocumentsSubmittalGridConfig = this.getDocumentsSubmittalListGridConfig();
        this.smAssociatedDocumentsGenericName = this.enums.SUPPLIER_MASTER_DOCUMENTS_GENERIC_NAME;
        this.smDocumentsSubmittalGenericName = this.enums.DOCUMENTS_SUBMITTAL_GENERIC_NAME;
        this.userData = this.dataService.getUser().getUserData();
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.restrictCustomer = (this.userData.restrictCustomer == null ? false : true);
        this.dmPwadmin = this.domain.getDmPwadmin();
        this.scope = {};
        this.smLineItem = {};
        this.currentIndex = 0;
        this.smDomainData = {};
        this.smRecord = {};
        this.smDocumentsSubmittal = {};
        this.Scope = $scope;
        this.inputElem = null;
        this.fileRef = [];
        this.disableSubmitBtn = true;
        this.attachedDocuments = [];
        if ( !this.domain.accessMap.tsAssocDox7 ) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go( 'error', { "data": this.warningMessage } );
        } else if ( this.domain.accessMap.tsAssocDox7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmAssocViewOnly = this.domain.getSupplierReadOnly();
        this.gridCanEdit = !this.isSmAssocViewOnly;
        this.submitGridCanEdit = true;
        this.$http = $http;
        this.messageDialogBoxService = messageDialogBoxService;
        this.hasSavedAttachmentBars = false;

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on( 'SITE_CODE_CHANGED', function ( event, arg ) {
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A' ) {
                self.domain.setSupplierReadOnly( true );
                self.setScreenViewOnly();
                if ( self.domain.rwChange ) {
                    self.$state.go( self.stateName, {}, { "reload": self.stateName } );
                }
            } else {
                self.domain.setSupplierReadOnly( false );
                self.isSmAssocViewOnly = !self.userCanEdit;
                if ( self.isSmAssocViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go( self.stateName, {}, { "reload": self.stateName } );
                }
            }
            self.loadSMAssociatedDocumentsGrid();
        } );

        $scope.$on( 'SUPPLIER_CHANGED', function ( event, arg ) {
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A' ) {
                self.domain.setSupplierReadOnly( true );
                self.setScreenViewOnly();
                if ( self.domain.rwChange ) {
                    self.$state.go( self.stateName, {}, { "reload": self.stateName } );
                }
            } else {
                self.domain.setSupplierReadOnly( false );
                self.isSmAssocViewOnly = !self.userCanEdit;
                if ( self.isSmAssocViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go( self.stateName, {}, { "reload": self.stateName } );
                }
            }
            self.loadSMAssociatedDocumentsGrid();
        } );

        this.smAssociatedDocumentsGridConfig = this.getListGridConfig();
        this.loadSMAssociatedDocumentsGrid();
        this.gridCanEdit = this.userData.allowDenyMap.DMTypesCreate.includes( 'DM' ); //.contains('DM')?true:false;
        this.applyMenuItemAccess();
    }

    getListGridConfig () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.smAssociatedDocumentsService.getListGridColumns( this.vari[0], this.$compile, this.Scope );
        gridConfig.selection = { "mode": 'single' };
        gridConfig.editing = {
            "mode":        'row',
            "editEnabled": false,
            "texts":       {
                "confirmDeleteMessage": ''
            }
        };
        gridConfig.bindingOptions = {
            "dataSource":          'vm.results',
            'editing.allowAdding': 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.smAssociatedDocumentsGridContainer );
            this.gridInstance = e.component;
            e.component.selectRowsByIndexes( 0 );
            var keys = this.gridInstance.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.smRowData = e.component.getSelectedRowsData( 0 )[0];
                if ( this.smRowData ) {
                    let rowData = this.smRowData;
                    super.setHeaderInfo( rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.smRowData = e.selectedRowsData[0];
            /*   if (e.selectedRowsData.length) {
                  this.currentIndex = this.smAssociatedDocumentsGridData.indexOf(e.selectedRowsData[0]);
              } */
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );

            // if ( e.data.dmsn === undefined || e.data.dmStatus != 'REL' ) {
            //     e.cancel = true;
            //     return;
            // }
            // if(gridDoubleClick(e)) {
            //     this.showDocument( e.data );
            // }
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.DMListRowSelectedData = e.data;
                var dmsn = e.data.dmsn;
                this.parentDmNumber = dmsn;
                if (dmsn === undefined) {
                    e.cancel = true;
                    return;
                }
                if (gridDoubleClick(e)) {
                    this.validationBeforeDownload(e);
                }
            }
        };

        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            this.rowToDelete = e.data;
            let dmDocumentSaveRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "dmsn":         this.rowToDelete.dmsn,
                "siteCode":     this.domain.currentSiteCode,
                "supplier":     this.domain.currentSupplierNumber
            };

            this.dataService.deleteGDmVendorRel( dmDocumentSaveRequestDTO )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    }
                    $log.info( 'row deleted' );
                } );
        };
        gridConfig.onInitNewRow = ( e ) => {
            let newRow = {};
            $log.info( 'onInitNewRow', e );
            e.data.businessUnit = this.userData.businessUnit;
            e.component.columnOption( "businessUnit", "allowEditing", false );
            e.data.docAuthor = this.userData.loginId;
            e.component.columnOption( "docAuthor", "allowEditing", false );
            e.data.owner = this.userData.loginId;
            e.component.columnOption( "owner", "allowEditing", false );
            e.data.dateModified = new Date();
            e.component.columnOption( "dateModified", "allowEditing", false );
            e.data.dmStatus = 'REL';
            e.component.columnOption( "dmStatus", "allowEditing", false );
            e.data.dmTypeCode = 'DM';
            e.component.columnOption( "dmTypeCode", "allowEditing", false );

            e.data.dmsn = undefined;
            this.newRow = e.data;
            this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            this.newRow.siteCode = this.domain.currentSiteCode;
            this.newRow.isSmCreating = 'T';
            this.newRow.isSmUpdating = 'F';
            this.newRow.srAssociatedDocumentsStatusPk = null;

            this.newRow.dateModified = this.newRow.dateModified ? this.dateToFrmtDate( this.newRow.dateModified ) : null;
            this.gridInstance.saveEditData();

            // this.setupAttachBars(this.resultAttachSettings);
        };

        gridConfig.onRowInserting = ( e ) => {
            $log.info( 'onRowInserting', e );

            var dmsn = e.data.dmsn;
            if ( dmsn === undefined ) {
                this.warningMessage = "Invalid DMSN";
                angular.element( '#warningMess' ).modal( 'show' );
                e.cancel = true;
            } else {
                this.validateDmsn( dmsn );
            }
        };
        gridConfig.onRowInserted = ( e ) => {
            $log.info( 'onRowInserted', e );
            this.loadSMAssociatedDocumentsGrid();
        };

        gridConfig.rowUpdating = ( e ) => {
            $.each( e, function ( index, col ) {
                if ( col.dataField === 'hostOrganization' ) {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": this.hostOrganizationList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'pfCode',
                        "displayExpr": 'pfCode'
                    };
                }
            } );
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
            if ( e.rowType == 'data' ) {
                if ( e.data.dmStatus != 'REL' ) {
                    e.rowElement.addClass('tip-gray-background');
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.smAssociatedDocumentsGridContainer, this.smAssociatedDocumentsGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.smAssociatedDocumentsGridContainer, this.smAssociatedDocumentsGenericName, this.gridConfigList, this.vari[0] );
        return gridConfig;
    }

    validationBeforeDownload(e) {
        let lang = this.vari[0];
        let params = {
            // businessUnit:  e.data.businessUnit,
            "businessUnit": this.userData.businessUnit,
            "dmType":       e.data.dmTypeCode
        };
        this.dataService.getDmType(params).then(dmTypeRtn => {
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
                    "filename":     e.data.filename,
                    "businessUnit": this.userData.businessUnit
                };
                this.dmDocumentDownloadRequestDTO = dmDocumentDownloadRequestDTO;
                let currDate = new Date();
                //    if((e.data.docSuperseded == "T") && (dmType.alwViewSupersededDoc == "M")){
                //         this.warningMessage = this.vari[0].DM_SUPERSED_DOCUMENT_DOWNLOAD_YES_NO;
                //         angular.element('#downloadWarningMessYesNo').modal('show');
                //     }else if((e.data.docSuperseded == "T") && (dmType.alwViewSupersededDoc == "P")){
                //         this.warningMessage =  this.vari[0].DM_SUPERSED_DOCUMENT_DOWNLOAD_OK;
                //         angular.element('#warningMess').modal('show');
                //     }else if((e.data.dmStatus == "OBS") && (dmType.alwViewObsDoc == "M")){
                //         this.warningMessage = this.vari[0].DM_OBS_DOCUMENT_DOWNLOAD_YES_NO;
                //         angular.element('#downloadWarningMessYesNo').modal('show');
                //     }else if((e.data.dmStatus == "OBS") && (dmType.alwViewObsDoc == "P")){
                //         this.warningMessage =  this.vari[0].DM_OBS_DOCUMENT_DOWNLOAD_OK;
                //         angular.element('#warningMess').modal('show');
                //     }else if((e.data.docReviewDate < this.dateToFrmtDate( currDate )) && (dmType.alwViewExpReviewDateDoc == "M")){
                //         this.warningMessage = this.vari[0].DM_PERIODIC_DOCUMENT_DOWNLOAD_YES_NO;
                //         angular.element('#downloadWarningMessYesNo').modal('show');
                //     }else if((e.data.docReviewDate < this.dateToFrmtDate( currDate )) && (dmType.alwViewExpReviewDateDoc == "P")){
                //         this.warningMessage =  this.vari[0].DM_PERIODIC_DOCUMENT_DOWNLOAD_OK;
                //         angular.element('#warningMess').modal('show');
                //     }else if((e.data.dmStatus == "REL")){
                this.downloadFile(dmDocumentDownloadRequestDTO);
                //}
            }
        });
    }

    loadSMAssociatedDocumentsGrid () {
        let associatedDocumentsRequestDTO = {
            "businessUnit":   this.domain.supplierBusinessUnit,
            "supplierNumber": this.domain.currentSupplierNumber,
            "siteCode":       this.domain.currentSiteCode
        };
        this.dataService.getDmDocumentList( associatedDocumentsRequestDTO )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.smAssociatedDocumentsGridData = [];
                    data.data.resultList.forEach(element => {
                        let index = this.smAssociatedDocumentsGridData.findIndex(obj => obj.dmsn === element.dmsn);
                        if (index === -1) {
                            this.smAssociatedDocumentsGridData.push(element);
                        } else {
                            if (element.associatedSupplier === this.domain.currentSupplierNumber) {
                                this.smAssociatedDocumentsGridData[index] = element;
                            }
                        }
                    });
                }
            } );
    }

    validateDmsn ( dmsn ) {
        if ( dmsn === undefined ) {
            this.warningMessage = "Invalid DMSN";
            angular.element( '#warningMess' ).modal( 'show' );
            this.loadSMAssociatedDocumentsGrid();
            return;
        }

        let associatedDocumentsRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         dmsn
        };
        this.dataService.getDmDocument( associatedDocumentsRequestDTO )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    $log.info( "validated dmsn:" + dmsn + ' -- ' + data.data );
                    if ( !data.data.success ) {
                        this.warningMessage = "Invalid DMSN";
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        this.addVendorRel( dmsn );
                    }
                    this.loadSMAssociatedDocumentsGrid();
                }
            } );
    }

    addVendorRel ( dmsn ) {
        let index = this.smAssociatedDocumentsGridData.findIndex(obj => obj.dmsn === dmsn);
        if (index > -1) {
            let warningMessage = this.vari[0].DUPLICATE_DM_DOCUMENT_FOR_SUPPLIER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let associatedDocumentsRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         dmsn,
            "siteCode":     this.domain.currentSiteCode,
            "supplier":     this.domain.currentSupplierNumber,
            "whoModified":  this.userData.loginId,
            "dateModified": this.frmtDateDetailedToDate(this.getCurrentDate(), true)
        };
        this.vendorRel = this.dataService.addGDmVendorRel( associatedDocumentsRequestDTO )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_DM_DOCUMENT_FOR_SUPPLIER" ) {
                        let warningMessage = this.vari[0].DUPLICATE_DM_DOCUMENT_FOR_SUPPLIER;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.$state.go( 'error', { "data": data.message } );
                    }
                } else {
                    $log.info( "created associated document for dmsn:" + dmsn );
                }
                this.loadSMAssociatedDocumentsGrid();
            } );
    }
    clickDelete () {
        $log.info( 'clickDelete' );
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let rowKeys = this.gridInstance.getSelectedRowKeys();

                    let self = this;
                    angular.forEach( rowKeys, ( row, key ) => {
                        let rIndex = gridGetRowIndexByKey( self.smAssociatedDocumentsGridContainer, row );
                        gridDeleteRow( self.smAssociatedDocumentsGridContainer, rIndex );
                    } );
                }
            });
    }

    clickAdd () {
        $log.info( 'clickAdd' );
        //this.setupAttachBars(this.resultAttachSettings);
        //this.shadowGrid = this.smAssociatedDocumentsGridData;
        this.gridInstance.addRow( this.smAssociatedDocumentsGridContainer );
    }

    openDmDocumentFindForm () {
        this.findFormLoaded.dmTemplateFindForm = true;
        this.timeout(() => {
            angular.element('#dmDocumentFindFormModal').modal('show');
            openDmDocumentFindForm(this, null);
        }, 0);
    }

    selectDmDocumentFind (selectedRow) {
        angular.element('#dmDocumentFindFormModal').modal('hide');
        if (selectedRow && selectedRow.dmsn) {
            this.addVendorRel(selectedRow.dmsn);
        }
    }

    setDomainData ( result ) {
        this.smRecords = result;
    }

    getDomainData () {
        return this.smRecords;
    }

    rowValidation () {
        if ( !this.newRow.commRefNum ) {
            this.warningMessage = this.vari[0].ENTER_COMM_CODE;
            angular.element( '#warningMess' ).modal( 'show' );
        }

        if ( !this.newRow.supplierStatus ) {
            this.warningMessage = this.vari[0].ENTER_SUUPLIER_STATUS;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        return true;
    }

    checkPrerequisites () {
        if ( angular.isObject( this.domain.currentSiteCode ) ) {
            this.$state.go( 'error', { "data": "SITE_CODE not set" } );
            angular.element( '#warnMess' ).modal( 'show' );
        }
        if ( angular.isObject( this.domain.currentSupplierNumber ) ) {
            this.$state.go( 'error', { "data": "SUPPLIER not set" } );
            angular.element( '#warnMess' ).modal( 'show' );
        }
    }

    clickHideWarning () {
        angular.element( '#warningMess' ).modal( 'hide' );
    }

    getDefaultModalSettings () {
        return {
            "modalHeader":     "Warning:",
            "modalMessage":    "",
            "canShowCancel":   false,
            "modalOkText":     "Ok",
            "modalCancelText": "Cancel"
        };
    }

    showDocumentByRowIndex( rowIndex ) {
        let gridInstance = getGridInstance(this.smAssociatedDocumentsGridContainer);
        let rows = gridInstance.getVisibleRows();
        let clickedRowData = rows[rowIndex];
        if (clickedRowData && clickedRowData.data) {
            this.downloadFile( clickedRowData.data );
        }
    }

    // showDocument ( rowData ) {
    //     if(rowData.dmStatus != 'REL' ) {
    //         return;
    //     } else {
    //         this.domain.setDomainData( rowData );
    //         let dmDocumentDownloadRequestDTO = {
    //             "dmsn":         rowData.dmsn,
    //             "docRev":       rowData.docRev,
    //             "fileName":     rowData.filename,
    //             "businessUnit": this.userData.businessUnit
    //         };
    //         this.downloadFile( dmDocumentDownloadRequestDTO );
    //     }
    // }

    // downloadFile ( data ) {
    //     this.API_BASE_URL = this.restService.getUrl();
    //     var url = this.API_BASE_URL + 'downloadDMDocument';
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     var hiddenField = document.createElement( "input" );
    //     hiddenField.setAttribute( "type", "hidden" );
    //     hiddenField.setAttribute( "name", "dmsn" );
    //     hiddenField.setAttribute( "value", data.dmsn );
    //     form.appendChild( hiddenField );

    //     hiddenField = document.createElement( "input" );
    //     hiddenField.setAttribute( "type", "hidden" );
    //     hiddenField.setAttribute( "name", "docRev" );
    //     hiddenField.setAttribute( "value", data.docRev );
    //     form.appendChild( hiddenField );

    //     hiddenField = document.createElement( "input" );
    //     hiddenField.setAttribute( "type", "hidden" );
    //     hiddenField.setAttribute( "name", "fileName" );
    //     hiddenField.setAttribute( "value", data.fileName );
    //     form.appendChild( hiddenField );

    //     hiddenField = document.createElement( "input" );
    //     hiddenField.setAttribute( "type", "hidden" );
    //     hiddenField.setAttribute( "name", "businessUnit" );
    //     hiddenField.setAttribute( "value", data.businessUnit );
    //     form.appendChild( hiddenField );

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "useDmDocument");
    //     hiddenField.setAttribute("value", false);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement( "input" );
    //     hiddenField.setAttribute( "type", "hidden" );
    //     hiddenField.setAttribute( "name", "_csrf" );
    //     hiddenField.setAttribute( "value", this.xsrf );
    //     form.appendChild( hiddenField );

    //     document.body.appendChild( form );
    //     form.submit();
    //     document.body.removeChild( form );
    //     return form.data;
    // }

    downloadFile(data) {
        // let self = this;
        // this.API_BASE_URL = this.dataService.API_BASE_URL;
        // var url = this.API_BASE_URL + 'downloadDMDocument';
        let downloadFileParams = {};
        downloadFileParams.dmsn = data.dmsn;
        downloadFileParams.docRev = data.docRev;
        downloadFileParams.fileName = data.filename;
        downloadFileParams.businessUnit = data.businessUnit ? data.businessUnit : this.userData.businessUnit;
        downloadFileParams.useDmDocument = true;
        downloadFileParams._csrf = this.xsrf;
        downloadFileFromServer('POST', 'downloadDMDocument', downloadFileParams);
        // let businessUnit = data.businessUnit ? data.businessUnit : this.userData.businessUnit;
        // this.dataService.updateRequests(false); //Show load panel
        // return this.$http({
        //     "method":  'POST',
        //     "url":     url,
        //     "data":    'dmsn=' + data.dmsn + '&docRev=' + data.docRev + '&fileName=' + data.filename + '&businessUnit=' + businessUnit + '&useDmDocument=' + true + '&_csrf=' + data._csrf,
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
        //         linkElement.setAttribute("download", data.filename);

        //         var clickEvent = new MouseEvent("click", {
        //             "view":       window,
        //             "bubbles":    true,
        //             "cancelable": false
        //         });
        //         linkElement.dispatchEvent(clickEvent);
        //     } catch (ex) {
        //         console.log(ex);
        //     }
        //     return true;
        // },
        // function (response) {
        //     self.dataService.updateReponses(false);
        //     console.log('error');
        //     return false;
        // });
    }

    /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen () {
        //this.loadUILayout();
    }

    assingViewDataSources ( quantityView ) {
        this.assignUILayoutDataSources( quantityView );
    }

    loadUILayout () {
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   'smSurveyResults',
            "businessUnit": this.userData.businessUnit
        };
        super.loadUILayout( params ).then( result => {
            if ( result && angular.isString( result.layoutObject ) ) {
                let uiLayoutObj = angular.fromJson( result.layoutObject );
                if ( uiLayoutObj ) {
                    $log.info( "Loading custom layout from server" );
                    if ( uiLayoutObj.quantityView ) {
                        this.quantityView = uiLayoutObj.quantityView;
                    }
                } else {
                    //this.defaultUiFields();
                }
            } else {
                //this.defaultUiFields();
                //$log.info("using default UI Layout for screen:"+params.screenName+" type:"+smType);
                if ( result && result.message ) {
                    $log.warn( "Error from server on uiLoad: ", result.message );
                }
            }
            //this.assingViewDataSources(this.quantityView);
            //let combinedArrayOfAllSection = [this.quantityView];
            //this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        } );
    }

    defaultUiFields () {
        this.quantityView = [
            {
                "id":                      "comments",
                "elementType":             "documentbar",
                "displayLabelID":          "DOCUMENT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "smRecord",
                "bindValue":               "comments",
                "width":                   "col-xs-12 col-sm-12 col-md-12",
                "attachmentSettingsName":  "commentsAttachSettings",
                "attachmentSaveEventName": "saveCommentsAttachments",
                "ngChangeEventName":       "updateCommentsText"
            }

        ];
    }

    initAttachmentBars () {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   50000000,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.smRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.standardTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SR",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        //this.setupAttachBars(this.commentsAttachSettings);
        //this.setupAttachBars(this.standardTextAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.commentsAttachSettings ];
    }

    applyMenuItemAccess () {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        /*If user is restrictSupplier, they have no permission to edit docs regardless of menu security*/

        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V" ) {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly () {
        this.isSmAssocViewOnly = true;
        this.gridCanEdit = false;
    }

    saveCommentsAttachments ( attachmentGrp ) {
        this.smRecord.attachmentGrp = attachmentGrp;
        this.smRecord.isAttachmentRevised = 'T';
    }

    updateCommentsText () {
        console.log( "updateCommentsText" );
        this.smRecord.isCommentsRevised = "T";
    }

    initSubmitDocument () {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.smAssociatedDocumentsService.getDmTypeList( params )
            .then( data => {
                $log.info( 'dmTypeList: ', data );
                if ( data.message ) {
                    if (this.vari[0][data.message]) {
                        this.warningMessage = this.vari[0][data.message];
                    } else {
                        this.warningMessage = data.message;
                    }
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    this.smDocumentsSubmittal.dmTypeList = data.dmTypeList;
                    angular.element( '#submitDocument' ).modal( 'show' );
                    this.initViewOnlyDocSubmittal = true;
                }
            } );
    }

    getDmType () {
        if ( this.smDocumentsSubmittal.selectedDmType && ( this.smDocumentsSubmittal.lastDmType != this.smDocumentsSubmittal.selectedDmType ) ) {
            this.smDocumentsSubmittal.lastDmType = this.smDocumentsSubmittal.selectedDmType;
            this.clearDocumentSubmitData();
            let params = {
                "businessUnit": this.userData.businessUnit,
                "dmType":       this.smDocumentsSubmittal.selectedDmType.dmTypeCode
            };

            this.smAssociatedDocumentsService.getDmType( params )
                .then( data => {
                    $log.info( 'dmTypeList: ', data );
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        this.initViewOnlyDocSubmittal = false;
                        if ( data.dmType.autoLinkDoc == 'R' ) {
                            this.enableReceiverNumFindForm = true;
                            this.enablePoNumberFindForm = false;
                            this.typeCodeNotR = false;
                            this.typeCodeNotP = true;
                        } else if ( data.dmType.autoLinkDoc == 'P' ) {
                            this.enableReceiverNumFindForm = false;
                            this.enablePoNumberFindForm = true;
                            this.typeCodeNotR = true;
                            this.typeCodeNotP = false;
                        } else {
                            this.enableReceiverNumFindForm = false;
                            this.enablePoNumberFindForm = false;
                            this.typeCodeNotR = true;
                            this.typeCodeNotP = true;
                        }
                        this.smDocumentsSubmittal.dmTypeDesc = data.dmType.typeDesc;
                    }
                } );
        }
    }

    openReceiverFindForm () {
        this.findFormLoaded.receiverFindForm = true;
        this.timeout(() => {
            angular.element( '#receiverQuery' ).modal( 'show' );
            openReceiverFindForm( this );
        }, 0);
    }

    receiverFindFormGridClickOK ( selectedRow ) {
        angular.element( '#receiverQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.receiverNum) {
            this.smDocumentsSubmittal.receiverNum = selectedRow.receiverNum;
        }
    }

    insertPoNumber () {
        this.findFormLoaded.poNumberFindForm = true;
        this.timeout(() => {
            angular.element( '#poNumberQuery' ).modal( 'show' );
            openPoNumberFindForm( this, true );
        }, 0);
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        this.smDocumentsSubmittal.poNumber = selectedRow[0].poNumber;
        this.smDocumentsSubmittal.poLineNum = selectedRow[0].poLine;
        this.smDocumentsSubmittal.poReleaseNum = selectedRow[0].releaseNum;
    }

    getDocumentsSubmittalListGridConfig () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.smAssociatedDocumentsService.getDocumentsSubmittalListGridColumns( this.vari[0], this.Scope, this.$compile );
        gridConfig.selection = { "mode": 'single' };
        gridConfig.editing = {
            "mode":  'cell',
            //"allowDeleting": true,
            "texts": {
                "confirmDeleteMessage": ''
            }
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'submittalList onContentReady', e );
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.paging = {
            "pageSize": 10
        };

        // gridConfig['stateStoring'] = initGridStateStoring(this, this.smDocumentsSubmittalGridContainer, this.smDocumentsSubmittalGenericName);
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smDocumentsSubmittalGridContainer, this.smDocumentsSubmittalGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    cancelDocumentSubmit () {
        this.clearDocumentSubmitData();
        angular.element( '#submitDocument' ).modal( 'hide' );
    }

    clearDocumentSubmitData () {
        this.smDocumentsSubmittal.receiverNum = "";
        this.smDocumentsSubmittal.poNumber = "";
        this.smDocumentsSubmittal.poLineNum = "";
        this.smDocumentsSubmittal.poReleaseNum = "";
        this.smDocumentsSubmittal.dmTypeDesc = "";
        this.attachedDocuments = [];
        this.smDocumentsSubmittalGridData = [];
        this.disableSubmitBtn = true;
    }

    clearPoData () {
        this.smDocumentsSubmittal.poNumber = "";
        this.smDocumentsSubmittal.poLineNum = "";
        this.smDocumentsSubmittal.poReleaseNum = "";
    }

    clearReceiverData () {
        this.smDocumentsSubmittal.receiverNum = "";
        this.smDocumentsSubmittal.poNumber = "";
        this.smDocumentsSubmittal.poLineNum = "";
        this.smDocumentsSubmittal.poReleaseNum = "";
    }

    selectFiles () {
        let self = this;
        if ( this.inputElem == null ) {
            this.inputElem = document.createElement( "INPUT" );
            this.inputElem.setAttribute( "type", "file" );
            this.inputElem.setAttribute( "ng-model", "file" );
            this.inputElem.setAttribute( "multiple", "true" );
            this.inputElem.addEventListener( 'change', function ( evt ) {
                var selectedFiles = evt.target.files;
                self.fileRef = selectedFiles;
                self.loadFileNames();
                evt.target.value = null; //JPC 3/16/16 Joe found that inserting the same attachment again does nothing.
            }, false );
        }
        this.inputElem.click();
    }

    loadFileNames() {
        this.documentNames = [];
        if (!this.fileRef) {
            return;
        }
        let self = this;
        self.attachedDocuments = [];
        Array.prototype.forEach.call( this.fileRef, fileObj => {
            self.documentNames.push(fileObj.name);
            self.attachedDocuments.push({
                "file":               fileObj,
                "filename":           fileObj.name,
                "documentStoredAs":   "P",
                "businessUnit":       this.userData.businessUnit,
                "supplier":           this.domain.currentSupplierNumber,
                "siteCode":           this.domain.currentSiteCode,
                "docTitle":           fileObj.name,
                "documentIdentifier": "",
                "documentRevision":   "",
                "dmReferenceDoc":     ""
            });
        });
        this.fileCheckDone();
        this.disableSubmitBtn = false;
    }

    uploadFileChecks () {
        let self = this;
        //User presses cancel on the file dialog the fileRef can be null.
        if ( !this.fileRef ) {
            return;
        }

        if ( this.fileRef.length > 0 ) {
            this.disableSubmitBtn = false;
            let preparedFilePromises = [];
            Array.prototype.forEach.call( this.fileRef, fileObj => {
                let preparedFilePromise = self.preparedFile( fileObj );
                preparedFilePromises.push(preparedFilePromise);
            });
            Promise.all( preparedFilePromises ).then(() => {
                self.fileCheckDone();
            });
        }
    }

    fileCheckDone() {
        $log.info("fileCheckDone: ", this.attachedDocuments);
        //grid refresh would not load until a record was added not ideal solution
        let grid = getGridInstance( this.smDocumentsSubmittalGridContainer );
        // gridData.addRow();
        // gridData.deleteRow(0);

        this.smDocumentsSubmittalGridData = this.attachedDocuments;

        this.timeout( () => {
            grid.clearSorting();
        }, 0);

        // self.smDocumentsSubmittalGridConfig = [];
        // self.smDocumentsSubmittalGridConfig = self.getDocumentsSubmittalListGridConfig();
        //refresh was just creating an infinate loop for some reason
        //gridData.refresh();
    }

    preparedFile ( fileInfo ) {
        let attachmentUploadDTO = {};

        attachmentUploadDTO.filename = fileInfo.name;
        attachmentUploadDTO.businessUnit = this.userData.businessUnit;
        attachmentUploadDTO.supplier = this.domain.currentSupplierNumber;
        attachmentUploadDTO.siteCode = this.domain.currentSiteCode;
        attachmentUploadDTO.docTitle = fileInfo.name;
        attachmentUploadDTO.documentIdentifier = "";
        attachmentUploadDTO.documentRevision = "";
        attachmentUploadDTO.dmReferenceDoc = "";

        /*
        //converting Base64
        var reader = new FileReader();
        let self_ = this;
        reader.onload = ( function ( evt ) {
            var binary = '';
            var bytes = new Uint8Array( evt.target.result );
            var len = bytes.byteLength;
            for ( var i = 0; i < len; i++ ) {
                binary += String.fromCharCode( bytes[i] );
            }

            attachmentUploadDTO.document = window.btoa( binary );//base64js.fromByteArray(bytes);
        } );

        reader.readAsArrayBuffer( fileInfo );
        this.attachedDocuments.push( attachmentUploadDTO );
        */
        var item = fileInfo; // item is a file
        var BYTES_PER_CHUNK = 1000 * 1024;
        var start = 0;
        var temp_end = start + BYTES_PER_CHUNK;
        var end = parseInt(item.size);
        if (temp_end > end) {
            temp_end = end;
        }
        var content = ''; // to be filled by the content of the file
        var uploading_file = item;
        let self = this;
        let defer = $.Deferred();
        let promise = defer.promise();
        let uploadDefer = $.Deferred();

        self.upload(start, end, temp_end, content, uploading_file, uploadDefer).then(content => {
            attachmentUploadDTO.document = window.btoa( content );
            self.attachedDocuments.push( attachmentUploadDTO );
            defer.resolve(true);
        });
        return promise;
    }

    submitAttachedDocs () {
        this.saveAttachedDocs( this.smDocumentsSubmittalGridData[0] );
    }

    saveAttachedDocs ( params ) {
        // set visible/changeable screen values (may have changed since table load)
        let self = this;
        if (params) {
            let  promise = Promise.resolve(true);
            if (!params.dmrsn) {
                promise = this.uploadDmDocumentFileAndGetUploadedFileInfo(params.file).then(data => {
                    if (data.message) {
                        self.showUploadErrorMessage();
                    } else {
                        params.dmrsn = data.dmrsn;
                    }
                });
            }
            Promise.all([ promise ]).then(() => {
                params.dmTypeCode = self.smDocumentsSubmittal.selectedDmType.dmTypeCode;
                params.poNumber = self.smDocumentsSubmittal.poNumber;
                params.poLine = self.smDocumentsSubmittal.poLineNum;
                params.releaseNum = self.smDocumentsSubmittal.poReleaseNum;
                params.receiverNum = self.smDocumentsSubmittal.receiverNum;
                params.supplier = self.domain.currentSupplierNumber;
                params.siteCode = self.domain.currentSiteCode ? self.domain.currentSiteCode : (self.userData.businessUnitObj.activateSupplierBySiteCode !== 'T' ? self.userData.businessUnitObj.defaultSiteCode : "");
                self.dataService.addDmDocument( params )
                    .then( data => {
                        $log.info( 'attachmentDocs: ', data );
                        if ( data.data.message ) {
                            self.warningMessage = self.getVariMessage( data.data.message );
                            angular.element( '#warningMess' ).modal( 'show' );
                            if ( data.data.message == "PO_SET_VALID_REQUIRED" ) {
                                self.clearPoData();
                            }
                            if ( data.data.message == "RECEIVER_REQUIRED" ) {
                                self.clearReceiverData();
                            }
                        } else {
                            self.smDocumentsSubmittalGridData.shift();
                            if ( self.smDocumentsSubmittalGridData.length == 0 || !self.smDocumentsSubmittalGridData[0].supplier) {
                                //clear all field, close model and update Associated Doc grid
                                self.clearDocumentSubmitData();
                                angular.element( '#submitDocument' ).modal( 'hide' );
                                self.loadSMAssociatedDocumentsGrid();
                            } else {
                                //pass next obj from array
                                self.saveAttachedDocs( self.smDocumentsSubmittalGridData[0] );
                            }
                        }
                    } );
            });
        }
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs = 'P') {
        return this.dataService.uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs).then(res => res.data);
    }

    showUploadErrorMessage(errorUploadingFiles) {
        let message = this.getVariMessage("ERROR_UPLOADING_FILES");
        this.showWarningMessage(message);
    }

    disableDeleteButton() {
        return !(this.smAssociatedDocumentsGridData && this.smAssociatedDocumentsGridData.length > 0) || (this.smRowData && this.domain.currentSupplierNumber != this.smRowData.associatedSupplier && this.smRowData.allowViewFromPortal === 'T');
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
                    if (!this.hasSavedAttachmentBars) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.$state.go(this.goingToStateWithoutSaving, {});
                        });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SmAssociatedDocumentsController;

