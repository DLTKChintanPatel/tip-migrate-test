// LINT_TAG 179F6AB18980CF1073721E23E5A0FADF65F96AB4B0949868EB27CDF9504C182C
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class SnParamsDomain {
    constructor () {
        SC.set( this, {} );
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        // this.isDefaultListsLoaded = false;
        // this.isAqlListDataLoaded = false
        // this.showSnHistory = false;

        this.mapSource = [];
        this.snParamsGridData = [];
        this.selectedListRow = {};
        this.originalRecord = {};
        this.currentSnParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.criteriaStatusList = [];
        this.recordNotEditing = true;
        this.gridSettings = {};
    }

    clear () {
        this.mapSource = [];
        this.snParamsGridData = [];
        this.selectedListRow = {};
        this.originalRecord = {};
        this.currentSnParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.gridSettings = {};
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.originalRecord = angular.copy(selectedListRow);
        this.selectedListRow = selectedListRow;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(data) {
        this.currentGridResults = data;
    }

    dumpToLog () {
        $log.info( 'ipTypeParamsDomain ', SC.get( this ) );
    }

    setScreenAccess() {
        let isEditable = true;
        if (!this.selectedListRow || this.accessType != 'E' || this.recordNotEditing) {
            isEditable = false;
        }
        return isEditable;
    }

    setTraceableConfigurationScreenAccess() {
        return this.accessType == 'E';
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        let htmlText = memoText;
        $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    getSaveSnReqDto() {
        this.selectedListRow.commentsText = this.removeHeadAndBodyTagsFromHTML( this.selectedListRow.commentsText );
        this.selectedListRow.reportHeaderCommentsText = this.removeHeadAndBodyTagsFromHTML( this.selectedListRow.reportHeaderCommentsText );
        this.selectedListRow.reportFooterCommentsText = this.removeHeadAndBodyTagsFromHTML( this.selectedListRow.reportFooterCommentsText );
        let params = {
            "ipTypeRecord":   this.selectedListRow,
            "businessUnit":   this.selectedListRow.businessUnit,
            "isCreating":     ( this.selectedListRow.ipTypePk != 0 && this.selectedListRow.ipTypePk > 0 ) ? false : true,
            "isUpdating":     this.selectedListRow.ipTypePk > 0 ? true : false,
            "isDeleting":     false,
            "isReactivating": false
        };
        return params;
    }

    saveSnCallback( savedSn, newSn ) {
        this.ipType = savedSn;
        if ( !newSn ) {
            this.currentGridResults[this.currentSnParamsRecordIndex] = savedSn;
        } else {
            this.snParamsGridData.push( savedSn );
            this.currentSnParamsRecordIndex = this.snParamsGridData.length - 1;
        }
        this.selectedListRow = savedSn;
        this.originalRecord = angular.copy(this.selectedListRow);
        this.dataChanged = false;
        this.saveDataDisable = true;
        this.isReactivating  = false;
        this.deleteDisable  = false;
    }

    static factory () {
        return new SnParamsDomain();
    }
}

export default SnParamsDomain;