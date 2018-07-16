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
        this.currentModifed = false;
        this.mapSource;

        this.userCanEdit = false;
        this.userViewOnly = true;
        this.recAreActive = false;
        this.isNewRecord = false;

        this.ipTypes = [];
        this.opCodeRequired = false;

        $log.info( "FaiDomain" );
    }

    getSelectedListRow () {
        return this.selectedRow;
    }

    setSelectedListRow ( row ) {
        this.selectedRow = row;
    }

    getUserCanEdit () {
        return this.userCanEdit && ( this.recAreActive || this.isNewRecord );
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
        this.currentModifed = true;
    }

    getCurrentModified () {
        return this.currentModified;
    }

    setCurrentRecordToNew () {
        this.currentRecord = {};
        this.isNewRecord = true;
    }

    setCurrentRecordFromSelected () {
        this.currentRecord = angular.copy( this.selectedRow );
        // handle dates
        let sr = this.selectedRow;
        let cr = this.currentRecord;
        if ( sr.firstDate ) {
            cr.firstDate = new Date( sr.firstDate );
        }
        if ( sr.dateModified ) {
            cr.dateModified = new Date( sr.dateModified );
        }
        if ( sr.reviewDate ) {
            cr.reviewDate = new Date( sr.reviewDate );
        }
        if ( sr.dateCompleted ) {
            cr.dateCompleted = new Date( sr.dateCompleted );
        }
        if ( sr.configEffectiveDate ) {
            cr.configEffectiveDate = new Date( sr.configEffectiveDate );
        }
        this.currentModifed = false;
        this.isNewRecord = false;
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

