// LINT_TAG 85EE3BD15110A9A8D0E7BC5A757876DEA738AE9C8DB904E2360B8412DE47BCA
'use strict';
import $log from 'hlog';
import moment from 'moment';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openMemoTextFindForm } from '../../common/memoTextFindForm/memoTextFindForm.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class GtProcessToolCriteriaController extends GtProcessController {
    constructor ( gtProcessToolCriteriaService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout) {
        super("gtProcessToolCriteria", dataService, gtprocessdomain, gtProcessToolCriteriaService, $state, $stateParams, $q, $scope, $timeout);

        this.gtProcessToolCriteriaService = gtProcessToolCriteriaService;
        this.domain = gtprocessdomain;

        this.gtToolCriteriaGridContainer = this.enums.GT_TOOL_CRITERIA_GRID_CONTAINER;
        this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
        this.userData = this.dataService.getUser().getUserData();
        this.transparentImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        this.inspectionImage = this.transparentImage;

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "processToolCriteria tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        let self = this;
        $scope.$on( 'SAVE_DATA', function () {
            self.saveCritRows();
        } );
        
        this.activateCal();
    }

    activateCal(){
        $( "#gtInspectionImageDiv" ).draggable( {
            "handle": 'img',
        } );
        this.attachmentBarSetup();
        this.gtToolCriteriaGridConfig = this.getGridConfig(this.vari[0]);

        this.setScreenAccess();
    }

    setScreenAccess() {
        this.userData.gtData.gtPwadmin
    }

    getGridConfig ( lang ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessToolCriteriaService.getGtToolCriteriaColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            this.gridInstance = getGridInstance( this.gtToolCriteriaGridContainer );
            if(this.gtToolCriteriaGridData && this.gtToolCriteriaGridData.length > 0) {
                //var keys = this.gridInstance.getSelectedRowKeys();
                if ( !this.selectedCriteria || !this.selectedRowIndex ) {
                    this.selectedCriteria = this.gtToolCriteriaGridData[0];
                    e.component.selectRowsByIndexes( 0 );
                    this.selectedRowIndex = 0;
                } else {
                    this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
                    e.component.selectRowsByIndexes( this.selectedRowIndex );
                }
                this.loadInspectionData();
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.selectedCriteria = e.data;
            this.selectedRowIndex = e.dataIndex;
            this.loadInspectionData();
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if ( col.dataField === 'attribute' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'PASS', "value": 'PASS' },
                            { "key": 'FAIL', "value": 'FAIL' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'passFail' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'P', "value": 'P' },
                            { "key": 'F', "value": 'F' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            } );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            if ( e.column.dataField == "measure" ) {
                if ( e.data.measurementType === 'A' ) {
                    e.cancel = true;
                }
            }

            if ( e.column.dataField == "attribute" ) {
                if ( e.data.measurementType === 'V' ) {
                    e.cancel = true;
                }
            }
            this.selectedRowIndex = this.gtToolCriteriaGridData.indexOf( e.data );
            e.component.selectRowsByIndexes( this.selectedRowIndex );
            this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
        };
        return gridConfig;
    }

    expandGtInspectGrid() {
        this.showInspectionText = false;
        getGridInstance(this.gtToolCriteriaGridContainer).option('height', 750);
    }

    shrinkGtInspectGrid() {
        this.showInspectionText = true;
        getGridInstance(this.gtToolCriteriaGridContainer).option('height', 500);
    }

    attachmentBarSetup () {
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.resultRemarksAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.instructionEditAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.instructionAttachSettings );
        this.setupAttachBars( this.resultRemarksAttachSettings );
        this.setupAttachBars( this.instructionEditAttachSettings );
    }

    loadInspectionData () {
        this.zoom = 1;
        this.resultRemarksAttachSettings.attachmentGrp = this.selectedCriteria.resultAttachmentGrp;
        this.instructionAttachSettings.attachmentGrp = this.selectedCriteria.instAttachmentGrp;
        if ( this.selectedCriteria.attachment != null ) {
            this.inspectionImage = this.selectedCriteria.attachment;
        } else {
            this.inspectionImage = this.transparentImage;
        }
    }

    openStandardRemarks () {
        angular.element( '#memoTextQuery' ).modal( 'show' );
        openMemoTextFindForm( this, "appliesToGtCriteria" );
    }

    memoTextFindFormGridClickOK ( data ) {
        angular.element( "#memoTextQuery" ).modal( "hide" );

        if ( this.gtToolCriteriaGridData[this.selectedRowIndex].resultText ) {
            this.gtToolCriteriaGridData[this.selectedRowIndex].resultText = data + this.gtToolCriteriaGridData[this.selectedRowIndex].resultText;
        } else {
            this.gtToolCriteriaGridData[this.selectedRowIndex].resultText = data;
        }
        this.changedMemotext();
    }

    processResultsRemarks ( rowData ) {
        rowData.isResultTextRevised = true;
        //set text to all other criteria lines?  Work around for master/detail issue.
        var critList = this.gtToolCriteriaGridData.filter( c =>{
            return ( c.critCode === rowData.critCode ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.resultText = rowData.resultText;
            e.resultAttachmentGrp = rowData.resultAttachmentGrp;
        } );
    }

    setHasChanged() {
        this.domain.flagChange = true;
    }

    createTimeStamp () {
        $log.info( 'createTimeStamp()' );
        let currentTime = moment().format( "MMM DD, YYYY" ) + " at " + moment().format( "h:mm:ss A" );

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        var input = document.getElementById( "resultRemarks" );

        if ( input == undefined ) {
            return;
        }
        var scrollPos = input.scrollTop;
        var pos = 0; // holds current cursor position
        var browser = ( ( input.selectionStart || input.selectionStart == "0" ) ?
            "ff" : ( document.selection ? "ie" : false ) );
        if ( browser == "ie" ) { // pre IE9
            input.focus();
            var range = document.selection.createRange();
            range.moveStart( "character", -input.value.length );
            pos = range.text.length;
        } else {
            pos = input.selectionStart;
        }

        // if the text in this.resultRemarks does not have a line break
        // at the end, put one there.
        let remarks = this.gtToolCriteriaGridData[this.selectedRowIndex].resultText;
        if ( remarks && remarks.indexOf( '\n' ) < remarks.length - 1 ) {
            remarks = remarks + '\n';
            if ( pos != 0 ) {
                pos++; // add 1 to the cursor position for the line break
            }
        }
        var front = remarks ? remarks.substring( 0, pos ) : ''; // text before the cursor (plus \n)
        var back = remarks ? remarks.substring( pos, remarks.length ) : ''; // text after the cursor
        input.value = front + timeStamp + "\n" + back; // new text with time stamp

        pos = pos + timeStamp.length;
        if ( browser == "ie" ) { // pre IE9
            input.focus();
            range = document.selection.createRange();
            range.moveStart( "character", -input.value.length );
            range.moveStart( "character", pos );
            range.moveEnd( "character", 0 );
            range.select();
        } else {
            // put cursor at next position after time stamp
            input.selectionStart = pos + 1;
            input.selectionEnd = pos + 1;
            input.focus();
        }
        input.scrollTop = scrollPos;
        $log.info( angular.element( input ).val() );
        this.gtToolCriteriaGridData[this.selectedRowIndex].resultText = input.value || '';
        this.processResultsRemarks( this.gtToolCriteriaGridData[this.selectedRowIndex]);
        this.setHasChanged();
    }

    changedMemotext () {
        this.setHasChanged();
        this.processResultsRemarks( this.gtToolCriteriaGridData[this.selectedRowIndex] );
        this.gtToolCriteriaGridData[this.selectedRowIndex].isResultTextRevised = true;
        this.gtToolCriteriaGridData[this.selectedRowIndex].isEdited = true;
        this.processResultsRemarks( this.gtToolCriteriaGridData[this.selectedRowIndex] );
    }

    saveResultRemarksAttachments ( attachmentGrp ) {
        this.setHasChanged();
        this.selectedCriteria.resultAttachmentGrp = attachmentGrp;
        this.processResultsAttachment( this.gtToolCriteriaGridData[this.selectedRowIndex] );
        
    }

    manageRows(){
        angular.element( '#gtToolCriteriaManageRows' ).modal( 'show' );
    }

    addMeasurement(){

        //copy the values from the current row.
        $log.info( "Insert row.  Previous row is:", this.selectedCriteria );
        
        var newRow = angular.merge( {}, this.gtToolCriteriaGridData[this.selectedRowIndex] ); //SHALLOW COPY the row.
        this.appendMeasurement( newRow, this.selectedRowIndex );
        newRow.isNewMeasurement = true;
        // ToDo save method 
        this.saveCritRows().then( ()=> {
            this.selectedRowIndex++;
            this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
            let dataGrid = getGridInstance( this.gtToolCriteriaGridContainer );
            dataGrid.selectRows(this.selectedCriteria, false );
        });
        
    }

    appendMeasurement ( newRow, rowIndex ) {
        newRow.numResultSn = 0; // this will be added at the server
        newRow.attribute = "";
        newRow.measure = null;
        newRow.passQty = 0;
        newRow.failQty = 0;
        newRow.serialNumber = null;
        newRow.piece = null;

        this.gtToolCriteriaGridData.splice( rowIndex + 1, 0, newRow );
        this.recalculateRowOrder();

    }

    deleteMeasurement(){
         //Calculate the minium number of rows for this currently selected criteria. if serialized skip preload type 1.

        let numRows = this.getMeasurementQtyRows( this.selectedCriteria ).numRows;
        let measurementRows = 0;
        this.gtToolCriteriaGridData.forEach( c =>{
            if ( ( c.critCode === this.selectedCriteria.critCode ) && ( c.critSN === this.selectedCriteria.critSN ) && ( c.critType === this.selectedCriteria.critType ) ) {
                measurementRows++;
            }
        } );
        //Allow delete if the number of rows for the criteria is above the minimum requirement.
        if ( measurementRows > numRows ) {
            let deleteRequest = {
                "deleteCriteria": false,
                "numResultSn": this.selectedCriteria.numResultSn,
                "businessUnit": this.selectedCriteria.businessUnit, 
                "gtsn": this.selectedCriteria.gtsn,
            };
            this.dataService.gtProcessDeleteCritRow( deleteRequest ).then( data =>{
                data = data.data;
                this.domain.toolCriteria = data.toolCriteria;
                this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                this.selectedRowIndex--;
                this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
                let dataGrid = getGridInstance( this.gtToolCriteriaGridContainer );
                dataGrid.selectRows(this.selectedCriteria, false );
            });
        } else {
            this.warningMessage = this.vari[0].ROW_CAN_NOT_BE_DELETED;
            angular.element('#gToolCriteriatWarn').modal('show');
        }
    }

    getMeasurementQtyRows ( criteria ) {
        let preLoad = "";
        if ( criteria.preloadQtyType ) {
            preLoad = criteria.preloadQtyType.toUpperCase();
        }
        let sampleSize = 1;
        let rowsPerPiece = criteria.numberRowsPerPiece ? criteria.numberRowsPerPiece : 0;
        let numRows = 0;
        let rpp = 1;
        switch ( preLoad ) {
            case "1":
                numRows = 1;
                break;
            case "M":
                numRows = sampleSize;
                break;
            case "S":
                numRows = sampleSize * rowsPerPiece;
                rpp = rowsPerPiece;
                break;
            default:
                $log.warn( "Unknown preloadQtyType value when evaluating deletion of measurement row." );
        }
        if ( numRows < 1 ) {
            numRows = 1;
        }
        let response = {
            "numRows":      numRows,
            "rowsPerPiece": rpp //For looping, to count pieces.
        };
        return response;
    }

    recalculateRowOrder () {
        for ( let i = 0; i < this.gtToolCriteriaGridData.length; i++ ) {
            this.gtToolCriteriaGridData[i].rowOrder = i + 1;
        }
    }

    saveCritRows ( ) {
       
        let saveToolCriteriaRowRequestDTO = {
            "assetNumber":         this.domain.gtSelectRow.toolNum,
            "businessUnit":        this.domain.gtSelectRow.businessUnit,
            "isInit":              false,
            "toolCriteria":        [],
        };
        for (var i=0; i < this.gtToolCriteriaGridData.length; i++){
            var saveChecks = {
                "isNewCriteriaRow":             false,
                "isNewMeasurement":             false,
                "isResultTextRevised":                false
            };
            if ( !this.gtToolCriteriaGridData[i].isNewCriteriaRow ) {
                this.gtToolCriteriaGridData[i].isNewCriteriaRow = false;
            }
            if ( !this.gtToolCriteriaGridData[i].isNewMeasurement ) {
                this.gtToolCriteriaGridData[i].isNewMeasurement = false;
            }
            if ( !this.gtToolCriteriaGridData[i].isResultTextRevised ) {
                this.gtToolCriteriaGridData[i].isResultTextRevised = false;
            }

            this.processResultsRemarks( this.gtToolCriteriaGridData[i] );

            this.gtToolCriteriaGridData[i] = angular.merge( {}, saveChecks, this.gtToolCriteriaGridData[i] ); //set some defaults.
            $log.info( "rowData: ", this.gtToolCriteriaGridData[i] );
            saveToolCriteriaRowRequestDTO.toolCriteria.push( this.gtToolCriteriaGridData[i] );
        }
        $log.info( 'saveToolCriteriaRowRequestDTO', saveToolCriteriaRowRequestDTO );
        return this.dataService.saveUpdateGtProcess( saveToolCriteriaRowRequestDTO ).then( data =>{
            data = data.data;
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#gToolCriteriatWarn').modal('show');
            } else {
                this.domain.toolCriteria = data.toolCriteria;
                this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
            }               
        } );
    }

    openInsertCriteria () {
        this.insertCriteriaObj = [];
        angular.element( "#gtInsertCriteria" ).modal( "show" );
    }

    insertCriteriaType ( common ) {
        this.insertCriteriaObj = [];
        if ( common == true ) {
            this.insertCriteriaObj.insertCommon = true;
        } else {
            this.insertCriteriaObj.insertBlank = true;
        }
    }

    deleteCriteria () {
        let params = {
            "deleteCriteria": true,
            "businessUnit":   this.selectedCriteria.businessUnit,
            "gtsn":           this.selectedCriteria.gtsn,
            "critCode":       this.selectedCriteria.critCode,
            "critType":       this.selectedCriteria.critType,
        };
        this.dataService.gtProcessDeleteCritRow( params ).then( data =>{
            data = data.data;
            this.domain.toolCriteria = data.toolCriteria;
            this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
            this.selectedRowIndex--;
            this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
            let dataGrid = getGridInstance( this.gtToolCriteriaGridContainer );
            dataGrid.selectRows(this.selectedCriteria, false );
        });
    }

    editCriteria ( description ) {
        this.insertCriteriaObj = [];
        if ( description == true ) {
            this.insertCriteriaObj.editBlank = true;
        } else {
            this.insertCriteriaObj.editInstructions = true;
        }
    }

    findFormCommonCrit () {
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        openCommonCriteriaFindForm( this, "GT" );
    }

    commonCriteriaFindFormGridClickOK ( rowData ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        this.insertCriteriaObj.commonCriteria = rowData[0].critCode;
    }

    insertCriteriaDone () {
        if ( this.insertCriteriaObj.commonCriteria) {
            let params = {
                "critCode":     this.insertCriteriaObj.commonCriteria,
                "isNewCriteriaRow": true,
                "gtsn": this.domain.gtSelectRow.gtsn,
                "businessUnit": this.userData.businessUnit,
                "critType": "C",
            };
            let insert = {
                "isInit": false,
                "assetNumber": this.domain.gtSelectRow.toolNum,
                "toolCriteria": [],
                "businessUnit": this.domain.gtSelectRow.businessUnit,
            }

            insert.toolCriteria.push(params);

            this.dataService.saveUpdateGtProcess( insert ).then( data =>{
                data = data.data;
                if ( data.message ) {
                    this.domain.ipInspectMessage = data.message;
                    angular.element( "#gToolCriteriatWarn" ).modal( "show" );
                } else {
                   this.domain.toolCriteria = data.toolCriteria;
                    this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                    this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
                }
            } );
                                   
        } else if ( this.insertCriteriaObj.blankDescription != null ) {
            
        }
    }

    insertBlankCrit() {
        angular.element( "#gtInsertCriteria" ).modal( "hide" );
        //save blank criteria
        let blankCriteria = {
            "critCode":     this.selectedCriteria.critCode,
            "isNewCriteriaRow": true,
            "gtsn": this.domain.gtSelectRow.gtsn,
            "businessUnit": this.userData.businessUnit,
            "critType": "X",
            "measurementType": this.selectedCriteria.measurementType,
        };
        let insert = {
            "isInit": false,
            "assetNumber": this.domain.gtSelectRow.toolNum,
            "toolCriteria": [],
            "businessUnit": this.domain.gtSelectRow.businessUnit,
        }
        insert.toolCriteria.push(blankCriteria);
        this.dataService.saveUpdateGtProcess( insert ).then( data =>{
            data = data.data;
            if ( data.message ) {
                this.domain.ipInspectMessage = data.message;
                angular.element( "#gToolCriteriatWarn" ).modal( "show" );
            } else {
                this.domain.toolCriteria = data.toolCriteria;
                this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
            }
        } );

    }

    zoomIn () {
        this.zoom++;
        $( '#gtImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOut () {
        if ( this.zoom > 0 ) {
            this.zoom--;
            $( '#gtImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
        }
    }

}

export default GtProcessToolCriteriaController;

