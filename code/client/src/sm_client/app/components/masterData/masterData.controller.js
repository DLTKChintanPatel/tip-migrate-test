// LINT_TAG 193A7D224E240A625635B6E01C32A2D4644AD3E643C37E6DA7326CB1B8EA9F64
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';

class MasterDataController extends ComponentController {
    constructor ( name, dataService, masterdatadomain, masterdataservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, masterdatadomain );
        this.domain = masterdatadomain;
        this.Scope = $scope.vm;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.masterDataService = masterdataservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
    }

    workOrderScreen () {
        this.$state.go("app.masterdata.mdworkorder.woquery");
    }

    convertDates( elem ) {
        if ( elem.adddate ) {
            elem.adddate = new Date(elem.adddate);
        }
        if ( elem.jobdate ) {
            elem.jobdate = new Date(elem.jobdate);
        }
        if ( elem.schCompleteDate ) {
            elem.schCompleteDate = new Date(elem.schCompleteDate);
        }
        if ( elem.configEffDate ) {
            elem.configEffDate = new Date(elem.configEffDate);
        }
        if ( elem.dateModifiedRouting ) {
            elem.dateModifiedRouting = new Date(elem.dateModifiedRouting);
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    convertDatesForServer( elem ) {
        let newElem = angular.copy(elem);
        if ( newElem.adddate ) {
            newElem.adddate = this.dateToFrmtDate(newElem.adddate);
        }
        if ( newElem.jobdate ) {
            newElem.jobdate = this.dateToFrmtDate(newElem.jobdate);
        }
        if ( newElem.schCompleteDate ) {
            newElem.schCompleteDate = this.dateToFrmtDate(newElem.schCompleteDate);
        }
        if ( newElem.configEffDate ) {
            newElem.configEffDate = this.dateToFrmtDate(newElem.configEffDate);
        }
        if ( newElem.dateModifiedRouting ) {
            newElem.dateModifiedRouting = this.dateToFrmtDate(newElem.dateModifiedRouting);
        }
        if ( newElem.hostLastImportDate ) {
            newElem.hostLastImportDate = this.dateToFrmtDate(newElem.hostLastImportDate);
        }
        return newElem;
    }
}
export default MasterDataController;
