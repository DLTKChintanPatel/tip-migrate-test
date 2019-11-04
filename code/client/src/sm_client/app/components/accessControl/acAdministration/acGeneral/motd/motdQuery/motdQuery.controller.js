// LINT_TAG CA8CD585296C8C7C407DF274EB0448D714201064AC06778B483EFAD9160B1D99
'use strict';
import $log from 'hlog';
import MotdController from '../motd.controller';
import moment from 'moment';

class MotdQueryController extends MotdController {
    constructor(motdQueryService, dataService, $state, motdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("motdQuery", motdQueryService, dataService, $state, motdDomain, $stateParams, $q, $scope,  $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.motdQueryService = motdQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "motdTitle":       null,
            "expireDate":      null,
            "readEveryLogin":  false,
            "appliesToAc":     false,
            "appliesToCa":     false,
            "appliesToGt":     false,
            "appliesToIp":     false,
            "appliesToNc":     false,
            "appliesToRi":     false,
            "appliesToSn":     false,
            "appliesToSpc":    false,
            "appliesToSr":     false,
            "appliesToAm":     false,
            "appliesToCh":     false,
            "appliesToTm":     false,
            "appliesToDm":     false,
            "appliesToDmv":    false,
            "appliesToSpr":    false,
            "appliesToSfe":    false,
            "dmvUnrestricted": false
        };
    }

    queryData() {
        $log.info( 'queryData' );
        let expireDateTo = angular.copy(this.domain.queryData.expireDateTo);
        let expireDateFrom = angular.copy(this.domain.queryData.expireDateFrom);
        expireDateTo = this.dateToFrmtDate(expireDateTo);
        expireDateFrom = this.dateToFrmtDate(expireDateFrom);

        if (expireDateFrom && !expireDateTo) {
            expireDateTo = expireDateFrom;
        } else if (!expireDateFrom && expireDateTo) {
            expireDateFrom = expireDateTo;
        }

        // expireDateTo = expireDateTo ? moment(new Date(expireDateTo)).add(1, 'days').subtract(1, 'second').toDate() : null;

        let params = {
            "motdSn":          this.domain.queryData.motdSn,
            "motdTitle":       this.domain.queryData.motdTitle,
            "expireDateFrom":  expireDateFrom,
            "expireDateTo":    expireDateTo,
            "readEveryLogin":  this.domain.queryData.readEveryLogin == null ? null : (this.domain.queryData.readEveryLogin ? 'T' : 'F'),
            "appliesToAc":     this.domain.queryData.appliesToAc == null ? null : (this.domain.queryData.appliesToAc ? 'T' : 'F'),
            "appliesToCa":     this.domain.queryData.appliesToCa == null ? null : (this.domain.queryData.appliesToCa ? 'T' : 'F'),
            "appliesToGt":     this.domain.queryData.appliesToGt == null ? null : (this.domain.queryData.appliesToGt ? 'T' : 'F'),
            "appliesToIp":     this.domain.queryData.appliesToIp == null ? null : (this.domain.queryData.appliesToIp ? 'T' : 'F'),
            "appliesToNc":     this.domain.queryData.appliesToNc == null ? null : (this.domain.queryData.appliesToNc ? 'T' : 'F'),
            "appliesToRi":     this.domain.queryData.appliesToRi == null ? null : (this.domain.queryData.appliesToRi ? 'T' : 'F'),
            "appliesToSn":     this.domain.queryData.appliesToSn == null ? null : (this.domain.queryData.appliesToSn ? 'T' : 'F'),
            "appliesToSpc":    this.domain.queryData.appliesToSpc == null ? null : (this.domain.queryData.appliesToSpc ? 'T' : 'F'),
            "appliesToSr":     this.domain.queryData.appliesToSr == null ? null : (this.domain.queryData.appliesToSr ? 'T' : 'F'),
            "appliesToAm":     this.domain.queryData.appliesToAm == null ? null : (this.domain.queryData.appliesToAm ? 'T' : 'F'),
            "appliesToCh":     this.domain.queryData.appliesToCh == null ? null : (this.domain.queryData.appliesToCh ? 'T' : 'F'),
            "appliesToTm":     this.domain.queryData.appliesToTm == null ? null : (this.domain.queryData.appliesToTm ? 'T' : 'F'),
            "appliesToDm":     this.domain.queryData.appliesToDm == null ? null : (this.domain.queryData.appliesToDm ? 'T' : 'F'),
            "appliesToDmv":    this.domain.queryData.appliesToDmv == null ? null : (this.domain.queryData.appliesToDmv ? 'T' : 'F'),
            "appliesToSpr":    this.domain.queryData.appliesToSpr == null ? null : (this.domain.queryData.appliesToSpr ? 'T' : 'F'),
            "appliesToSfe":    this.domain.queryData.appliesToSfe == null ? null : (this.domain.queryData.appliesToSfe ? 'T' : 'F'),
            "dmvUnrestricted": this.domain.queryData.dmvUnrestricted == null ? null : (this.domain.queryData.dmvUnrestricted ? 'T' : 'F'),
            "businessUnit":    this.userData.businessUnit
        };

        this.motdQueryService.getMotdQueryResult( params ).then( data => {
            $log.info( 'motdList: ', data );
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let modifiedData = data.motdList.map(row => {
                    row.expireDateValue = this.dateToFrmtDate(row.expireDate);
                    row.readEveryLogin = row.readEveryLogin == 'T' ? true : false;
                    row.appliesToAc = row.appliesToAc == 'T' ? true : false;
                    row.appliesToCa = row.appliesToCa == 'T' ? true : false;
                    row.appliesToGt = row.appliesToGt == 'T' ? true : false;
                    row.appliesToIp = row.appliesToIp == 'T' ? true : false;
                    row.appliesToNc = row.appliesToNc == 'T' ? true : false;
                    row.appliesToRi = row.appliesToRi == 'T' ? true : false;
                    row.appliesToSn = row.appliesToSn == 'T' ? true : false;
                    row.appliesToSpc = row.appliesToSpc == 'T' ? true : false;
                    row.appliesToSr = row.appliesToSr == 'T' ? true : false;
                    row.appliesToAm = row.appliesToAm == 'T' ? true : false;
                    row.appliesToCh = row.appliesToCh == 'T' ? true : false;
                    row.appliesToTm = row.appliesToTm == 'T' ? true : false;
                    row.appliesToDm = row.appliesToDm == 'T' ? true : false;
                    row.appliesToDmv = row.appliesToDmv == 'T' ? true : false;
                    row.appliesToSpr = row.appliesToSpr == 'T' ? true : false;
                    row.appliesToSfe = row.appliesToSfe == 'T' ? true : false;
                    row.dmvUnrestricted = row.dmvUnrestricted == 'T' ? true : false;
                    return row;
                });
                this.domain.originalGridData = modifiedData;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = null;
                this.$state.go('app.motd.motdlist');
            }
        } );
    }

    dateChanged(dateField) {
        if (this.domain.queryData.expireDateFrom  && this.domain.queryData.expireDateTo && this.domain.queryData.expireDateFrom  > this.domain.queryData.expireDateTo) {
            this.domain.queryData[dateField] = null;
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }
}

export default MotdQueryController;
