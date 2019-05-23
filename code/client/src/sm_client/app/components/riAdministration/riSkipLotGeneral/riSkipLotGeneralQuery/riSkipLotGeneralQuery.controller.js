// LINT_TAG 1F6BCEAAB88FFFD771307F5E14F3CD488432C6C227AB98BCEBAD88BD7C7058CB
'use strict';
import $log from 'hlog';
import RiSkipLotGeneralController from '../riSkipLotGeneral.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';

class RiSkipLotGeneralQueryController extends RiSkipLotGeneralController {
    constructor(riSkipLotGeneralQueryService, dataService, $state, riSkipLotGeneralDomain, $stateParams, $q, $scope, $location, $timeout, riSkipLotGeneralService, messageDialogBoxService) {
        super("riSkipLotGeneralQuery", riSkipLotGeneralService, dataService, $state, riSkipLotGeneralDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riSkipLotGeneralQueryService = riSkipLotGeneralQueryService;
        this.parentScope = $scope.$parent.$parent;

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query = {
        };
    }

    query() {
        $log.info( 'query' );
        let params = {
            "partGroup":     this.domain.query.partGroup,
            "skipFrequency": this.domain.query.skipFrequency,
            "overrideDays":  this.domain.query.overrideDays,
            "qualLotsReq":   this.domain.query.qualLotsReq,
            "rstatus":       'A',
            "businessUnit":  this.userData.businessUnit
        };
        this.riSkipLotGeneralQueryService.getRiSkipLotTmplList( params )
            .then( data => {
                $log.info( 'riSkipLotGeneralList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.riSkipLotTmplList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.riskiplotgeneral.riskiplotgenerallist');
                }
            } );
    }

    openPartGroupFindForm() {
        angular.element( '#partGroupQuery' ).modal( 'show' );
        openPartGroupFindForm(this);
    }

    partGroupFindFormGridClickOK( selectedRow ) {
        angular.element( '#partGroupQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].partGroup) {
            this.domain.query.partGroup = selectedRow[0].partGroup;
        }
    }
}

export default RiSkipLotGeneralQueryController;
