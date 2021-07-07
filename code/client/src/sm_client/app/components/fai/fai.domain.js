// LINT_TAG 62679DBFAEE998B772388B23228668E48285A8539CD922123629970D68868975
'use strict';
import $log from 'hlog';

const FAI = new WeakMap();
class FaiDomain {
    constructor () {
        FAI.set( this, {} );

        this.faiListData = [];
        this.faiListIdx = -1;
        this.selectedRow = null;
        this.gridResults = [];
        this.currentRecord = {};
        this.currentModified = false;
        this.mapSource;

        this.userCanEdit = false;
        this.userViewOnly = true;
        this.recAreActive = true;
        this.isNewRecord = false;

        this.ipTypes = [];
        this.opCodeRequired = false;

        this.allAttachmentBarSettings = [];

        $log.info( "FaiDomain" );
    }

    getSelectedListRow () {
        return this.selectedRow;
    }

    setSelectedListRow ( row ) {
        this.selectedRow = row;
    }

    getUserCanEdit () {
        return this.userCanEdit;
    }

    getUserViewOnly () {
        return !this.getUserCanEdit();
    }

    setCurrentGridResults ( results ) {
        this.gridResults = results;
    }

    getCurrentGridResults () {
        return this.gridResults;
    }

    setCurrentModified () {
        $log.info( "setCurrentModified" );
        this.currentModified = true;
    }

    getCurrentModified () {
        return this.currentModified;
    }

    setCurrentRecordToNew () {
        this.currentRecord = {};
        this.isNewRecord = true;
    }

    processTypesForFAI () {
        if ( this.ipTypes && this.ipTypes.length > 0 ) {
            let typeOcnt = 0;
            let typePcnt = 0;
            let limit = this.ipTypes.length;
            for ( let i = 0 ; i < limit ; i++ ) {
                if ( this.ipTypes[i].firstReceipt == 'T' ) {
                    if ( this.ipTypes[i].firstArticleKeyRel == 'O' ) {
                        typeOcnt++;
                    }
                    if ( this.ipTypes[i].firstArticleKeyRel == 'P' ) {
                        typePcnt++;
                    }
                }
            }
            this.opCodeRequired = ( typePcnt == 0 && typeOcnt > 0 ) ? true : false;
        } else {
            this.opCodeRequired = false;
        }
    }

    static factory () {
        return new FaiDomain();
    }
}

export default FaiDomain;

