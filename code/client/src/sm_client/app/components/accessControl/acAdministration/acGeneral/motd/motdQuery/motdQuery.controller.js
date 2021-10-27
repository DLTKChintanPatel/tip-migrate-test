// LINT_TAG 41B7FCD6B6550DE1276060A80AF60034B106604CCD736DB24A2B17664D213FBC
'use strict';
import $log from 'hlog';
import MotdController from '../motd.controller';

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
            "appliesToFme":    undefined,
            "appliesToCm":     undefined,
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
            "motdTitle":      this.domain.queryData.motdTitle,
            "expireDateFrom": expireDateFrom,
            "expireDateTo":   expireDateTo,
            "businessUnit":   this.userData.businessUnit
        };

        this.convertBooleanQueryDataToString(params, this.domain.booleanFields, this.domain.booleanExtFields);

        this.motdQueryService.getMotdQueryResult( params ).then( data => {
            $log.info( 'motdList: ', data );
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let modifiedData = data.motdList.map(row => {
                    row.expireDateValue = this.dateToFrmtDate(row.expireDate);
                    this.convertStringToBoolean(row, this.domain.booleanFields, this.domain.booleanExtFields);
                    return row;
                });
                this.domain.originalGridData = modifiedData;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = null;
                this.$state.go('app.motd.motdlist');
            }
        } );
    }

    convertBooleanQueryDataToString(params, booleanFields, booleanExtFields) {
        booleanFields.forEach(dataField => {
            params[dataField] = this.domain.queryData[dataField] == null ? null : (this.domain.queryData[dataField] ? 'T' : 'F');
        });

        booleanExtFields.forEach(dataField => {
            params[dataField] = this.domain.queryData[dataField] == null ? null : (this.domain.queryData[dataField] ? 'T' : 'F');
        });
    }

    convertStringToBoolean(row,  booleanFields, booleanExtFields) {
        booleanFields.forEach(dataField => {
            row[dataField] = row[dataField] == 'T' ? true : false;
        });

        booleanExtFields.forEach(dataField => {
            row.gMotdExt[dataField] = row.gMotdExt[dataField] == 'T' ? true : false;
        });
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
        this.domain.queryData.appliesToCm = true;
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
        this.domain.queryData.appliesToCm = false;
        this.domain.queryData.appliesToFme = false;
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
