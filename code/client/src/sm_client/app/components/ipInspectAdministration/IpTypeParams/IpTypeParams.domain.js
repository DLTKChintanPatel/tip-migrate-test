// LINT_TAG 354A76D61C5897C6CDF234A34A499AE6D7BB846473988D9223D67C2BB095967E
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class IpTypeParamsDomain {
    constructor () {
        SC.set( this, {} );
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.isDefaultListsLoaded = false;
        this.isAqlListDataLoaded = false;
        this.showIpTypeHistory = false;

        this.mapSource = [];
        this.ipTypeParamsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentIpTypeParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.criteriaStatusList = [];
        this.currentRecordReportMemoFetched = false;
        this.currentRecordCommentMemoFetched = false;
        this.allAttachmentBarSettings = [];

        this.localizationService = {};
        this.saveDataWarningModalActive = false;
        this.gridSettings = {};
    }

    clear () {
        this.mapSource = [];
        this.ipTypeParamsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentIpTypeParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.allAttachmentBarSettings = [];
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
        if (!this.selectedListRow || this.accessType != 'E' || this.selectedListRow.rstatus != "A") {
            isEditable = false;
        }
        return isEditable;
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

    getSaveIpTypeReqDto() {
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

    saveIpTypeCallback( savedIpType, newIpType ) {
        this.ipType = savedIpType;
        if ( !newIpType ) {
            this.currentGridResults[this.currentIpTypeParamsRecordIndex] = savedIpType;
        } else {
            this.ipTypeParamsGridData.push( savedIpType );
            this.currentIpTypeParamsRecordIndex = this.ipTypeParamsGridData.length - 1;
        }
        this.selectedListRow = savedIpType;
        this.originalRecord = angular.copy(this.selectedListRow);
        this.dataChanged = false;
        this.saveDataDisable = true;
        this.isReactivating  = false;
        this.deleteDisable  = false;
    }

    static factory () {
        return new IpTypeParamsDomain();
    }
}

export default IpTypeParamsDomain;