'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class FaiController extends ComponentController {
    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor ( name, dataService, faidomain, faiservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = faidomain;
        this.service = faiservice;

        this.$state = $state;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on( 'UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        this.activate();
    }

    activate () {
        $log.info( "FaiController activate" );
        super.activate();
    }

    canCreateFai () {
        if ( this.domain.userCanEdit ) {
            return true;
        } else {
            return false;
        }
    }

    canDeleteFai () {
        if ( this.$state.current.name != 'app.fai.faiquery' && this.domain.userCanEdit &&
                this.domain.selectedRow ) {
            return true;
        } else {
            return false;
        }
    }

    canSaveFai () {
        if ( this.$state.current.name == 'app.fai.faiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord && this.domain.currentModifed ) {
            return true;
        } else {
            return false;
        }
    }

    canCancelFai () {
        if ( this.$state.current.name == 'app.fai.faiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord &&
                ( this.domain.currentModifed || this.domain.isNewRecord ) ) {
            return true;
        } else {
            return false;
        }
    }

    allowPrevFai () {
        if ( this.domain.gridResults.length > 0 && this.domain.faiListIdx > 0 &&
                this.$state.current.name != 'app.fai.faiquery' ) {
            return true;
        } else {
            return false;
        }
    }

    allowNextFai () {
        if ( this.domain.gridResults.length > 0 &&
                this.domain.faiListIdx < this.domain.gridResults.length - 1 &&
                this.$state.current.name != 'app.fai.faiquery' ) {
            return true;
        } else {
            return false;
        }
    }

    cancelFaiChanges () {
        this.domain.setCurrentRecordFromSelected();
    }

    createFaiButton () {
        if ( this.$state.current.name == 'app.fai.faiinspect' ) {
            this.scope.$broadcast( 'FAI_NEW_RECORD' );
        } else {
            this.domain.isNewRecord = true;
            this.$state.go( 'app.fai.faiinspect' );
        }
    }

    deleteFaiButton () {
        //?? should maybe just call delete from here.
    }

    saveFaiChanges () {
        this.scope.$broadcast( 'FAI_SAVE_RECORD' );
    }

    firstFai () {
        this.domain.faiListIdx = 0;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }

    prevFai () {
        this.domain.faiListIdx--;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }

    nextFai () {
        this.domain.faiListIdx++;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }

    lastFai () {
        this.domain.faiListIdx = this.domain.gridResults.length - 1;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }
}

export default FaiController;