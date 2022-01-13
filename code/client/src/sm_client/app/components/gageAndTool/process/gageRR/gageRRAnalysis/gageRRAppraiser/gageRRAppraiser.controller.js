// LINT_TAG 76FA1F9DAEEA1A621C888A8347CF140DEAA855DE122F5D5D70D1732276CC6C52
'use strict';
import $log from 'hlog';
import GageRRController from '../../gageRR.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPartNumberFindForm } from '../../../../../common/partNumberFindForm/partNumberFindForm.controller';

class GageRRAppraiserController extends GageRRController {
    constructor(gageRRAppraiserService, dataService, $state, gagerrdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('gageRRAppraiser', dataService, gagerrdomain, gageRRAppraiserService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.gageRRAppraiserService = gageRRAppraiserService;
        // this.domain = gagerrdomain;

        if (!this.domain.recordCreationInProcess && this.domain.selectedListRow) {
            this.loadDetails();
        }

        let self = this;

        $scope.$on('RECORD_CHANGED', function() {
            self.loadDetails();
        });

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function() {
            //self.loadDetails();
        });

        $(document).on('wheel', 'input[type=number]', function (e) {
            return false;
        });

        $(document).on('keydown', 'input[type=number]', function (e) {
            if (e.keyCode === 38 || e.keyCode === 40) {
                e.preventDefault();
            }
        });
    }

    loadDetails() {
        let params = {};
        params.businessUnit = this.domain.selectedListRow.businessUnit;
        params.gtrrsn = this.domain.selectedListRow.gtrrsn;
        let self = this;
        this.gageRRAppraiserService.getGageRrDetailsResults(params).then( data => {
            $log.info("getGageRrDetailsResults", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.details = data.details;
                self.domain.origDetails = angular.copy(self.domain.details);
            }
        });
    }

    computeTrialAvg(trial) {
        let cnt = 0;
        let total = 0;
        let fname = '';
        for (let i = 1; i <= 10; i++) {
            fname = 'test' + i;
            if (typeof trial[fname] != 'undefined' && trial[fname] != null ) {
                cnt++;
                total += trial[fname];
            }
        }
        trial.xbar = +(total / cnt).toFixed(6);
    }

    computeColVals(detail, cname) {
        let max = null;
        let min = null;
        let cnt = 0;
        let total = 0;
        let val;
        let suff = cname.substring(4);
        let aname = 'avg' + suff;
        let rname = 'range' + suff;
        for (let i = 0; i < 3; i++) {
            if (typeof detail.trial[i][cname] != 'undefined' && detail.trial[i][cname] != null) {
                val = detail.trial[i][cname];
                cnt++;
                total += val;
                if (val > max || max == null) {
                    max = val;
                }
                if (val < min || min == null) {
                    min = val;
                }
            }
        }
        if ( cnt > 0) {
            detail[aname] = +(total / cnt).toFixed(6);
            detail[rname] = +(max - min).toFixed(6);
        } else {
            detail[aname] = null;
            detail[rname] = null;
        }
    }

    computeDetailVals(detail) {
        let cnt = 0;
        let total = 0;
        let fname = '';
        for (let i = 1; i <= 10; i++) {
            fname = 'avg' + i;
            if (typeof detail[fname] != 'undefined' && detail[fname] != null) {
                cnt++;
                total += detail[fname];
            }
        }
        detail.xbar = +(total / cnt).toFixed(6);

        cnt = 0;
        total = 0;
        for (let i = 1; i <= 10; i++) {
            fname = 'range' + i;
            if (typeof detail[fname] != 'undefined' && detail[fname] != null) {
                cnt++;
                total += detail[fname];
            }
        }
        detail.rbar = +(total / cnt).toFixed(6);
    }

    testChanged(arr) {
        $log.info("testChanged:", arr);
        // recompute visible
        let detail = this.domain.details[arr[0]];
        let trial = detail.trial[arr[1]];
        let cname = arr[2];
        this.computeTrialAvg(trial);
        this.computeColVals(detail, cname);
        this.computeDetailVals(detail);
        this.markChanged();
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.domain.dataChanged && !super.getGoingToState().includes("gagerr")) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openLoginFind(idx) {
        this.idx = idx;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRowData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowData && selectedRowData[0].loginId) {
            this.domain.details[this.idx].loginid = selectedRowData[0].loginId;
        }
    }

    openPartFind(idx) {
        this.idx = idx;
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (row && row[0].partNumber) {
            this.domain.details[this.idx].partNumber = row[0].partNumber;
        }
    }
}

export default GageRRAppraiserController;
