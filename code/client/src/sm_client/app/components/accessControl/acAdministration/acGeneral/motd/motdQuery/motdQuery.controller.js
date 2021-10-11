// LINT_TAG 1AB81E5E8F2F40A1BD2F6C157C264F084C30218BADDD0064B0AC6F268B64390E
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
            "expireDateFrom":  null,
            "expireDateTo":    null,
            "readEveryLogin":  undefined,
            "appliesToAc":     undefined,
            "appliesToCa":     undefined,
            "appliesToGt":     undefined,
            "appliesToIp":     undefined,
            "appliesToNc":     undefined,
            "appliesToRi":     undefined,
            "appliesToSn":     undefined,
            "appliesToSpc":    undefined,
            "appliesToSr":     undefined,
            "appliesToAm":     undefined,
            "appliesToCh":     undefined,
            "appliesToTm":     undefined,
            "appliesToDm":     undefined,
            "appliesToDmv":    undefined,
            "appliesToSpr":    undefined,
            "appliesToSfe":    undefined,
            "dmvUnrestricted": undefined,
            "toggledCheck":    true,
            "appliesToApq":    undefined,
            "appliesToRsk":    undefined,
            "appliesToFme":    undefined
        };
    }

    queryData() {
        $log.info( 'queryData' );
        let expireDateTo = null;
        let expireDateFrom = null;
        if (this.domain.queryData.expireDateFrom) {
            expireDateFrom = this.dateToFrmtDate(this.domain.queryData.expireDateFrom);
        }
        if (this.domain.queryData.expireDateTo) {
            expireDateTo = this.dateToFrmtDate(this.domain.queryData.expireDateTo);
        }

        let params = {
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
            "appliesToSpr":    null,
            "appliesToSfe":    this.domain.queryData.appliesToSfe == null ? null : (this.domain.queryData.appliesToSfe ? 'T' : 'F'),
            "appliesToApq":    this.domain.queryData.appliesToApq == null ? null : (this.domain.queryData.appliesToApq ? 'T' : 'F'),
            "appliesToRsk":    this.domain.queryData.appliesToRsk == null ? null : (this.domain.queryData.appliesToRsk ? 'T' : 'F'),
            "appliesToFme":    this.domain.queryData.appliesToFme == null ? null : (this.domain.queryData.appliesToFme ? 'T' : 'F'),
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
                    row.gMotdExt.appliesToApq = row.gMotdExt.appliesToApq == 'T' ? true : false;
                    row.gMotdExt.appliesToRsk = row.gMotdExt.appliesToRsk == 'T' ? true : false;
                    row.gMotdExt.appliesToFme = row.gMotdExt.appliesToFme == 'T' ? true : false ;
                    return row;
                });
                this.domain.originalGridData = modifiedData;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = null;
                this.$state.go('app.motd.motdlist');
            }
        } );
    }

    checkAll() {
        this.domain.queryData.appliesToAc = true;
        this.domain.queryData.appliesToAm = true;
        this.domain.queryData.appliesToCa = true;
        this.domain.queryData.appliesToCh = true;
        this.domain.queryData.appliesToDm = true;
        this.domain.queryData.appliesToGt = true;
        this.domain.queryData.appliesToIp = true;
        this.domain.queryData.appliesToNc = true;
        this.domain.queryData.appliesToRi = true;
        this.domain.queryData.appliesToSn = true;
        this.domain.queryData.appliesToSpc = true;
        this.domain.queryData.appliesToSr = true;
        this.domain.queryData.appliesToTm = true;
        this.domain.queryData.appliesToSfe = true;
        this.domain.queryData.appliesToApq = true;
        this.domain.queryData.appliesToRsk = true;
        this.domain.queryData.appliesToFme = true;
        //this.domain.queryData.appliesToSpr = true;
        this.domain.queryData.toggledCheck = false;
    }

    uncheckAll() {
        this.domain.queryData.appliesToAc = false;
        this.domain.queryData.appliesToAm = false;
        this.domain.queryData.appliesToCa = false;
        this.domain.queryData.appliesToCh = false;
        this.domain.queryData.appliesToDm = false;
        this.domain.queryData.appliesToGt = false;
        this.domain.queryData.appliesToIp = false;
        this.domain.queryData.appliesToNc = false;
        this.domain.queryData.appliesToRi = false;
        this.domain.queryData.appliesToSn = false;
        this.domain.queryData.appliesToSpc = false;
        this.domain.queryData.appliesToSr = false;
        this.domain.queryData.appliesToTm = false;
        this.domain.queryData.appliesToSfe = false;
        this.domain.queryData.appliesToApq = false;
        this.domain.queryData.appliesToRsk = false;
        //this.domain.queryData.appliesToSpr = false;
        this.domain.queryData.toggledCheck = true;
    }

    dateChanged(dateField) {
        $log.info("dateChanged: ", dateField);
        let checkDate = null;
        if (this.domain.queryData && this.domain.queryData[dateField]) {
            checkDate = new Date(this.domain.queryData[dateField]);
        }
        if (checkDate && checkDate.getFullYear() > 1903) {
            if (this.domain.queryData.expireDateFrom  && this.domain.queryData.expireDateTo && this.domain.queryData.expireDateFrom  > this.domain.queryData.expireDateTo) {
                this.domain.queryData[dateField] = null;
                let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }
}

export default MotdQueryController;
