// LINT_TAG F3971C8FF5D773C8A7D2260818B33AFB294D52311B9EACE43C3D7B79B6DDC3A3
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openMemoTextFindForm } from '../../common/memoTextFindForm/memoTextFindForm.controller';

class GtProcessToolCriteriaController extends GtProcessController {
    constructor ( gtProcessToolCriteriaService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout) {
        super("gtProcessToolCriteria", dataService, gtprocessdomain, gtProcessToolCriteriaService, $state, $stateParams, $q, $scope, $timeout);

        this.gtProcessToolCriteriaService = gtProcessToolCriteriaService;
        this.domain = gtprocessdomain;

        this.gtToolCriteriaGridContainer = this.enums.GT_TOOL_CRITERIA_GRID_CONTAINER;
        this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];

        this.gtToolUsageGridContainer = 'gtProcessToolGridContainer';
        this.gtCriteriaGridContainer = 'gtCriteriaGridContainer';
        this.toolNumEntry = { "toolNum": "", "toolNumDesc": "", "toolBeingValidated": false }; //Tool entered on record tools dialog
        this.criteriaToolUsageData = []; //Dataset used by the record tools grid.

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
        this.attachmentBarSetup();
        this.gtToolCriteriaGridConfig = this.getGridConfig(this.vari[0]);
    }

    getGridConfig ( lang ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessToolCriteriaService.getGtToolCriteriaColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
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
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.selectedCriteria = e.data;
            this.selectedRowIndex = e.dataIndex;
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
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

        this.setupAttachBars( this.instructionAttachSettings );
        this.setupAttachBars( this.resultRemarksAttachSettings );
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

        this.selectedCriteria;
        let numRows = this.getMeasurementQtyRows( this.selectedCriteria ).numRows;
        let measurementRows = 0;
        this.gtToolCriteriaGridData.forEach( c =>{
            if ( ( c.critCode === this.selectedCriteria.critCode ) && ( c.critSN === this.selectedCriteria.critSN ) && ( c.critType === this.selectedCriteria.critType ) ) {
                measurementRows++;
            }
        } );
        //Allow delete if the number of rows for the criteria is above the minimum requirement.
        if ( measurementRows > numRows ) {
            // let deleteRequest = {
                
            // };
            //this.gtProcessToolCriteriaService.ipDeleteCriteria( deleteRequest );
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

    gtRecordToolsClick () {
        this.getGtRecordToolsGridSettings();
        this.gtToolCriteriaGridConfig = this.getGridCriteriaModalConfig(this.vari[0]);
        //JPC 8/18/16 ID#31946
        //Filter by current criteria.
        // let rows = getGridInstance( this.gtCriteriaGridContainer ).getSelectedRowsData();
        // let currRow = rows[0];
        // this.criteriaToolUsageData = this.gtCritToolData.filter( row => {
        //     return ( row.critCode === currRow.critCode ) && ( row.critSn === currRow.critSN ) && ( row.critType === currRow.critType );
        // } );
        // $log.info( "criteriaToolUsageData", this.criteriaToolUsageData );
        //modal is already launched by button click.
    }

    getGtRecordToolsGridSettings () {

        this.gtToolUsageGridConfiguration = this.getGtToolUsageGridConfig( this.vari[0] );
        //mwi 4/15/2016 #31946 - auto focus does not work in modal windows, so we need to set
        //focus on the window is shown instead of using auto focus in the html
        $( '#ipRecordTools' ).on( 'shown.bs.modal', function () {
            $( '#txtToolNumber' ).focus();
        } );
        //mwi 4/15/2016 #31946 - if we are in the tool number text box, we want to tab (keyCode 9) and enter (keyCode 13)
        //keys to process the tool number entered in the text box
        $( document ).delegate( '#txtToolNumber', 'keydown', ( e ) => {
            var keyCode = e.keyCode || e.which;
            if ( keyCode == 9 || keyCode == 13 ) {
                e.preventDefault(); //stops the tab key from moving to the next field
                // if(!this.recordIsViewOnly){
                this.addTool();
                // }
            }
        } );
    }

    getGtToolUsageGridConfig ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessToolCriteriaService.getGtToolUsageColumns( lang, this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        // let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            this.gridInstance = getGridInstance( this.gtToolUsageGridContainer );
            var keys = this.gridInstance.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }


    getGridCriteriaModalConfig ( lang ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessToolCriteriaService.getGtCriteriaColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.selection = {
            mode: 'multiple'
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            this.gridInstance = getGridInstance( this.gtToolCriteriaGridContainer );
            if(this.gtToolCriteriaGridData && this.gtToolCriteriaGridData.length > 0) {
                //var keys = this.gridInstance.getSelectedRowKeys();
                if ( !this.selectedGtToolCriteria || !this.selectedGtToolRowIndex ) {
                    this.selectedGtToolCriteria = this.gtToolCriteriaGridData[0];
                    e.component.selectRowsByIndexes( 0 );
                    this.selectedGtToolRowIndex = 0;
                } else {
                    this.selectedGtToolCriteria = this.gtToolCriteriaGridData[this.selectedGtToolRowIndex];
                    e.component.selectRowsByIndexes( this.selectedGtToolRowIndex );
                }
                this.getGtCritToolData();
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info( 'onSelectionChanged', e );
            this.selectedGtCrits = e.selectedRowsData;
        }

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.selectedGtToolCriteria = e.data;
            this.selectedGtToolRowIndex = e.dataIndex;
            this.getGtCritToolData();
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
        };
        return gridConfig;
    }

    getGtCritToolData(){
        let params={
            gtsn: this.selectedGtToolCriteria.gtsn,
            businessUnit: this.selectedGtToolCriteria.businessUnit
        };
        return this.dataService.getGtResultToolUsage(params)
            .then(data=>{
                data = data.data;
                if(data.message){
                    this.warningMessage = data.message;
                    angular.element('#gToolCriteriatWarn').modal('show');
                }
                else{
                    this.gtCritToolData = data.gtResultToolUsageList;
                }
            })
    }

    addTool () { //Validate entered Tool Number and save.
        if ( this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated ) {
            this.toolNumEntry.toolNum = angular.uppercase( this.toolNumEntry.toolNum );
            this.validateAndSaveToolNumberEntry();

            if ( this.failedValidation ) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage = this.failedValidation.message;
                if ( this.failedValidation.askToContinue ) {
                    this.modalYesEvent = this.saveToolNumEntered;
                    if ( this.failedValidation.message == "YES_NO_VARIABLE" ) {
                        this.warningMessage = this.vari[0].ENTER_VALID_TOOL_SOFT_WARN;
                    }
                    angular.element( '#warningMessYesNo' ).modal( 'show' );
                } else {
                    angular.element( '#ipInspectInspectWarn' ).modal( 'show' );
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered();
            }
        }
    }

    validateAndSaveToolNumberEntry () {
        this.failedValidation = null;
        //Check for duplicate entry for this criteria.
        this.toolNumEntry.toolBeingValidated = true;
        // let rows = angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        // this.currentCriteriaRow = rows[0];
        for(let criteria of this.selectedGtCrits){
            this.gtProcessToolCriteriaService.validateToolNumber( this.toolNumEntry.toolNum, criteria, this.gtCritToolData, null, this.domain.gtType.gageValidate ).then( validation => {
                this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
                $( '#txtToolNumber' ).focus();
                this.focusId = "txtToolNumber";
                if ( !validation.validated ) {
                    this.failedValidation = validation;
                }
            } );
        }
    }

    saveToolNumEntered () {
        for(let criteria of this.selectedGtCrits){
            this.gtProcessToolCriteriaService.saveToolNumEntered( this.toolNumEntry, criteria, this.selectedGtToolCriteria.gtsn, this.selectedGtToolCriteria.businessUnit, this.userData.loginId, this.gtCritToolData, this.criteriaToolUsageData ).then( () => {
                let dataGrid = getGridInstance( this.gtToolUsageGridContainer );
                dataGrid.refresh();
                this.toolNumEntry.toolBeingValidated = false;
                $( '#txtToolNumber' ).focus();
            } );
        }
        this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
        this.toolNumEntry.toolNumDesc = "";
    }

    clickHideWarningYesNo () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        this.toolNumEntry.toolNum = "";
        this.toolNumEntry.toolNumDesc = "";
        this.doFocus();
    }

    modalContinueClickYes () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        this.modalYesEvent();
        this.modalYesEvent = null;
        this.doFocus();
    }

}

export default GtProcessToolCriteriaController;

